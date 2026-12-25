import { defineShard } from 'anthelion';
import { match } from 'anthelion/helpers';

// The setup file has no version in its URL or version resource, and the DisplayVersion it writes is not detected.
// The version is in the text of the compressed NSIS header (EastmoneySpeciality 12.2.0).
const url = 'https://swdlcdn.eastmoney.com/swc8_free_high/dfcfw_high.exe';

// Minimal LZMA1 decoder: returns the first `size` bytes of a raw stream that starts with its 5-byte properties.
function unlzma(input: Buffer, size: number): Buffer {
	const properties = input[0]!;
	const lc = properties % 9;
	const lp = Math.floor(properties / 9) % 5;
	const pb = Math.floor(properties / 45);
	const probabilities = (length: number) => new Uint16Array(length).fill(1024);
	const literals = probabilities(0x300 << (lc + lp));
	const [isMatch, isRep0Long] = [probabilities(192), probabilities(192)];
	const [isRep, isRepG0, isRepG1, isRepG2] = [probabilities(12), probabilities(12), probabilities(12), probabilities(12)];
	const slots = [probabilities(64), probabilities(64), probabilities(64), probabilities(64)];
	const [special, align] = [probabilities(128), probabilities(16)];
	const lengths = () => ({ choice: probabilities(2), low: probabilities(128), mid: probabilities(128), high: probabilities(256) });
	const [matchLengths, repLengths] = [lengths(), lengths()];

	let position = 10;
	let range = 0xffffffff;
	let code = input.readUInt32BE(6);
	const normalize = () => {
		if (range >= 0x1000000) return;
		if (position >= input.length) throw new Error('LZMA stream is truncated');
		range = (range << 8) >>> 0;
		code = ((code << 8) | input[position++]!) >>> 0;
	};
	const bit = (table: Uint16Array, index: number) => {
		normalize();
		const probability = table[index]!;
		const bound = (range >>> 11) * probability;
		if (code < bound) {
			range = bound;
			table[index] = probability + ((2048 - probability) >> 5);
			return 0;
		}
		range -= bound;
		code -= bound;
		table[index] = probability - (probability >> 5);
		return 1;
	};
	const tree = (table: Uint16Array, bits: number, base = 0) => {
		let node = 1;
		for (let i = 0; i < bits; i++) node = (node << 1) | bit(table, base + node);
		return node - (1 << bits);
	};
	const reverse = (table: Uint16Array, bits: number, base = 0) => {
		let [node, value] = [1, 0];
		for (let i = 0; i < bits; i++) {
			const next = bit(table, base + node);
			node = (node << 1) | next;
			value |= next << i;
		}
		return value;
	};
	const direct = (bits: number) => {
		let value = 0;
		for (let i = 0; i < bits; i++) {
			normalize();
			range >>>= 1;
			const next = code >= range ? 1 : 0;
			if (next) code -= range;
			value = value * 2 + next;
		}
		return value;
	};
	const length = (table: ReturnType<typeof lengths>, posState: number) => {
		if (!bit(table.choice, 0)) return 2 + tree(table.low, 3, posState << 3);
		if (!bit(table.choice, 1)) return 10 + tree(table.mid, 3, posState << 3);
		return 18 + tree(table.high, 8);
	};

	const output = Buffer.alloc(size);
	let [at, state] = [0, 0];
	let reps = [0, 0, 0, 0];
	while (at < size) {
		const posState = at & ((1 << pb) - 1);
		if (!bit(isMatch, (state << 4) + posState)) {
			const context = ((at & ((1 << lp) - 1)) << lc) + ((at ? output[at - 1]! : 0) >> (8 - lc));
			const base = 0x300 * context;
			let symbol = 1;
			if (state >= 7) {
				let matched = output[at - reps[0]! - 1]!;
				while (symbol < 0x100) {
					const expected = (matched >> 7) & 1;
					matched <<= 1;
					const next = bit(literals, base + ((1 + expected) << 8) + symbol);
					symbol = (symbol << 1) | next;
					if (next !== expected) break;
				}
			}
			while (symbol < 0x100) symbol = (symbol << 1) | bit(literals, base + symbol);
			output[at++] = symbol & 0xff;
			state = state < 4 ? 0 : state < 10 ? state - 3 : state - 6;
			continue;
		}
		let count: number;
		if (bit(isRep, state)) {
			if (!bit(isRepG0, state)) {
				if (!bit(isRep0Long, (state << 4) + posState)) {
					state = state < 7 ? 9 : 11;
					output[at] = output[at - reps[0]! - 1]!;
					at++;
					continue;
				}
			} else {
				const index = !bit(isRepG1, state) ? 1 : !bit(isRepG2, state) ? 2 : 3;
				const [distance] = reps.splice(index, 1);
				reps.unshift(distance!);
			}
			count = length(repLengths, posState);
			state = state < 7 ? 8 : 11;
		} else {
			count = length(matchLengths, posState);
			state = state < 7 ? 7 : 10;
			const slot = tree(slots[Math.min(count - 2, 3)]!, 6);
			let distance = slot;
			if (slot >= 4) {
				const bits = (slot >> 1) - 1;
				distance = (2 | (slot & 1)) * 2 ** bits;
				distance += slot < 14 ? reverse(special, bits, distance - slot) : direct(bits - 4) * 16 + reverse(align, 4);
			}
			reps = [distance, reps[0]!, reps[1]!, reps[2]!];
		}
		if (reps[0]! >= at) throw new Error('LZMA stream is damaged');
		for (; count > 0 && at < size; count--, at++) output[at] = output[at - reps[0]! - 1]!;
	}
	return output;
}

export default defineShard(async () => {
	const response = await fetch(url, { headers: { range: 'bytes=0-1048575' } });
	if (response.status !== 206) throw new Error(`${url} returned ${response.status} for a range request`);
	const setup = Buffer.from(await response.arrayBuffer());
	// The signature is followed by the header size (4), the archive size (4) and one LZMA stream that starts with the header.
	const signature = setup.indexOf('NullsoftInst');
	if (signature < 0) throw new Error('No NSIS header found');
	const header = unlzma(setup.subarray(signature + 20), 4 + setup.readUInt32LE(signature + 12));
	const {
		groups: [version],
	} = match(header.toString('latin1'), /EastmoneySpeciality (\d+(?:\.\d+)+)/, 'No version found in the NSIS header');

	return {
		version,
		urls: () => [
			{ url, architecture: 'x86' },
			{ url, architecture: 'x64' },
		],
		replace: true,
		releaseNotes: { releaseNotesUrl: 'https://emdesk.eastmoney.com/pc_activity/Pages/VIPTrade/pages/professional.html' },
	};
});

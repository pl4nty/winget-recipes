import { defineShard } from 'anthelion';
import { match } from 'anthelion/helpers';

// The setup file has no version in its URL or version resource, and Inno Setup's AppVersion is not set.
// The version is only in AppVerName (Find+Run Robot 2.239.03), the second string of the compressed setup header.
const url = 'https://www.donationcoder.com/Software/Mouser/findrun/downloads/FindAndRunRobotSetup.exe';

async function bytes(start: number, length: number) {
	const response = await fetch(url, { headers: { range: `bytes=${start}-${start + length - 1}` } });
	if (response.status !== 206) throw new Error(`${url} returned ${response.status} for a range request`);
	return Buffer.from(await response.arrayBuffer());
}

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

async function appVerName() {
	// The loader's offset table starts with "rDlPtS" and has the offset of the setup data at byte 32.
	const loader = await bytes(0, 0x200000);
	const table = loader.indexOf('rDlPtS');
	if (table < 0) throw new Error('No Inno Setup offset table found');
	const setup = await bytes(loader.readUInt32LE(table + 32), 0x20000);
	const id = setup.toString('latin1', 0, 64);
	if (!id.startsWith('Inno Setup Setup Data (')) throw new Error('No Inno Setup data found');

	// A 64-byte ID, then CRC (4), stored size (4), compression flag (1) and 4096-byte chunks that each follow a CRC (4).
	const end = Math.min(setup.length, 73 + setup.readUInt32LE(68));
	const chunks = [];
	for (let at = 73; at < end; at += 4100) chunks.push(setup.subarray(at + 4, Math.min(at + 4100, end)));
	const header = unlzma(Buffer.concat(chunks), 1024);

	const nameLength = header.readUInt32LE(0);
	const start = 8 + nameLength;
	const text = header.subarray(start, start + header.readUInt32LE(4 + nameLength));
	return text.toString(id.includes('(u)') ? 'utf16le' : 'latin1');
}

export default defineShard(async () => {
	const {
		groups: [version],
	} = match(await appVerName(), / (\d+(?:\.\d+)+)$/, 'No version found in AppVerName');

	return {
		version,
		urls: () => [url],
		replace: true,
	};
});

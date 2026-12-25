import { defineShard } from 'anthelion';
import { inflateRawSync } from 'node:zlib';

// The setup file has no version in its URL, version resource or uninstall entry. The version is in the release history
// inside the installer (MessengerHistory.txt), which lists the newest version last.
const url = 'https://update.hiworks.com/messenger/HiworksMessengerSetup.exe';

async function bytes(start: number, length: number) {
	const response = await fetch(url, { headers: { range: `bytes=${start}-${start + length - 1}` } });
	if (response.status !== 206) throw new Error(`${url} returned ${response.status} for a range request`);
	return Buffer.from(await response.arrayBuffer());
}

export default defineShard(async () => {
	const signature = (await bytes(0, 0x100000)).indexOf('NullsoftInst');
	if (signature < 0) throw new Error('No NSIS header found');

	// After the header and archive sizes, every block is a size, whose top bit means compressed, and raw deflate data.
	let version: string | undefined;
	for (let at = signature + 20, count = 0; !version && count < 60; count++) {
		const size = (await bytes(at, 4)).readUInt32LE(0) & 0x7fffffff;
		if (count > 0 && size < 50_000) {
			const block = await bytes(at + 4, size);
			try {
				const text = inflateRawSync(block).toString('latin1');
				if (text.includes('Messenger History')) version = [...text.matchAll(/^Version : (\d+(?:\.\d+)+)/gm)].at(-1)?.[1];
			} catch {
				// NSIS writes stored deflate blocks in its own format, which zlib rejects. The text file has none.
			}
		}
		at += 4 + size;
	}
	if (!version) throw new Error('No version found in MessengerHistory.txt');

	return {
		version,
		urls: () => [url],
		replace: true,
		releaseNotes: { releaseNotesUrl: 'https://biz-solution.hiworks.com/download/hiworks' },
	};
});

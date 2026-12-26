import { defineShard } from 'anthelion';
import { inflateRawSync } from 'node:zlib';

// The setup file has no version in its URL, version resource or uninstall entry. The Qt DLLs inside have the Qt version (5.11.1.0).
const url = 'https://build-system.fman.io/static/public/files/Qt%20Designer%20Setup.exe';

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
	for (let at = signature + 20, count = 0; !version && count < 40; count++) {
		const size = (await bytes(at, 4)).readUInt32LE(0) & 0x7fffffff;
		// The Qt plugins are small, so the large libraries can be skipped.
		if (count > 0 && size < 500_000) {
			const block = await bytes(at + 4, size);
			try {
				const file = inflateRawSync(block).toString('utf16le');
				version = /ProductName\0+Qt5\0/.test(file) ? /ProductVersion\0+(\d+\.\d+\.\d+)\.0\0/.exec(file)?.[1] : undefined;
			} catch {
				// NSIS writes stored deflate blocks in its own format, which zlib rejects. Try the next file.
			}
		}
		at += 4 + size;
	}
	if (!version) throw new Error('No Qt DLL with a version found');

	return {
		version,
		urls: () => [url],
		replace: true,
	};
});

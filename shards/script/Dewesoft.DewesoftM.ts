import { inflateRawSync } from 'node:zlib';
import { defineShard } from 'anthelion';

const url = 'https://downloads.dewesoft.com/other-software/DewesoftM-windows.zip';

// Reads one file from a zip or msix (which may use zip64).
function unzip(zip: Buffer, file: string): Buffer {
	const eocd = zip.lastIndexOf(Buffer.from([0x50, 0x4b, 0x05, 0x06]));
	if (eocd < 0) throw new Error('No zip end of central directory record');
	let p = zip.readUInt32LE(eocd + 16);
	if (p === 0xffffffff) {
		const locator = zip.lastIndexOf(Buffer.from([0x50, 0x4b, 0x06, 0x07]));
		p = Number(zip.readBigUInt64LE(Number(zip.readBigUInt64LE(locator + 8)) + 48));
	}
	while (zip.readUInt32LE(p) === 0x02014b50) {
		const method = zip.readUInt16LE(p + 10);
		let compressed = zip.readUInt32LE(p + 20);
		let local = zip.readUInt32LE(p + 42);
		const extraStart = p + 46 + zip.readUInt16LE(p + 28);
		const extraEnd = extraStart + zip.readUInt16LE(p + 30);
		if (zip.toString('utf8', p + 46, extraStart) === file) {
			// zip64 extra field: uncompressed, compressed, local header offset (only those set to 0xffffffff)
			for (let e = extraStart; e + 4 <= extraEnd; e += 4 + zip.readUInt16LE(e + 2)) {
				if (zip.readUInt16LE(e) !== 1) continue;
				let q = e + 4;
				if (zip.readUInt32LE(p + 24) === 0xffffffff) q += 8;
				if (compressed === 0xffffffff) {
					compressed = Number(zip.readBigUInt64LE(q));
					q += 8;
				}
				if (local === 0xffffffff) local = Number(zip.readBigUInt64LE(q));
			}
			const start = local + 30 + zip.readUInt16LE(local + 26) + zip.readUInt16LE(local + 28);
			const data = zip.subarray(start, start + compressed);
			return method === 8 ? inflateRawSync(data) : data;
		}
		p = extraEnd + zip.readUInt16LE(p + 32);
	}
	throw new Error(`${file} not found in zip`);
}

// The zip is unversioned and Komac finds no version in the nested msix, so read it from AppxManifest.xml.
export default defineShard(async () => {
	const response = await fetch(url);
	const state = response.headers.get('etag');
	if (!response.ok || !state) throw new Error(`No DewesoftM zip with an ETag (${response.status})`);
	const msix = unzip(Buffer.from(await response.arrayBuffer()), 'DewesoftM.msix');
	const manifest = unzip(msix, 'AppxManifest.xml').toString('utf8');
	const version = /<Identity\b[^>]*\bVersion="(\d+(?:\.\d+){3})"/.exec(manifest)?.[1];
	if (!version) throw new Error('No Identity Version in AppxManifest.xml');

	return {
		version,
		urls: () => [{ url, nestedInstallerMatches: ['DewesoftM.msix'] }],
		state,
		replace: true,
	};
});

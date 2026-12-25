import { inflateRawSync } from 'node:zlib';

import { defineShard } from 'anthelion';
import { msDownloadCenter } from 'anthelion/strategies';

/** Reads one file from a zip without downloading the rest of it. */
async function zipEntry(url: string, name: string) {
	const range = async (range: string) => {
		const response = await fetch(url, { headers: { Range: `bytes=${range}` } });
		if (response.status !== 206) throw new Error(`${url} returned ${response.status}`);
		return Buffer.from(await response.arrayBuffer());
	};
	const size = Number((await fetch(url, { method: 'HEAD' })).headers.get('content-length'));
	const tail = await range(`${Math.max(size - 65557, 0)}-${size - 1}`);
	const end = tail.lastIndexOf('PK\x05\x06', undefined, 'latin1');
	const start = tail.readUInt32LE(end + 16);
	const directory = await range(`${start}-${start + tail.readUInt32LE(end + 12) - 1}`);
	const entry = directory.indexOf(name) - 46;
	if (entry < 0) throw new Error(`${name} not found in ${url}`);
	const offset = directory.readUInt32LE(entry + 42);
	const header = await range(`${offset}-${offset + 29}`);
	const data = offset + 30 + header.readUInt16LE(26) + header.readUInt16LE(28);
	const bytes = await range(`${data}-${data + directory.readUInt32LE(entry + 20) - 1}`);
	return directory.readUInt16LE(entry + 10) ? inflateRawSync(bytes) : bytes;
}

/** ProductVersion from the Property table of an MSI, which is an OLE compound file. */
function productVersion(msi: Buffer) {
	const sectorSize = 1 << msi.readUInt16LE(30);
	const sector = (index: number) => msi.subarray((index + 1) * sectorSize, (index + 2) * sectorSize);
	const chain = (table: Buffer, first: number, read: (index: number) => Buffer) => {
		const parts: Buffer[] = [];
		for (let index = first; index < 0xfffffffa; index = table.readUInt32LE(index * 4)) parts.push(read(index));
		return Buffer.concat(parts);
	};
	const fat = Buffer.concat(
		Array.from({ length: Math.min(msi.readUInt32LE(44), 109) }, (_, i) => sector(msi.readUInt32LE(76 + i * 4))),
	);
	const directory = chain(fat, msi.readUInt32LE(48), sector);
	const miniFat = chain(fat, msi.readUInt32LE(60), sector);
	const miniStream = chain(fat, directory.readUInt32LE(116), sector);
	const stream = (name: string) => {
		const entry = directory.indexOf(`${name}\0`, 0, 'utf16le');
		if (entry < 0) throw new Error('MSI table not found');
		const [first, size] = [directory.readUInt32LE(entry + 116), directory.readUInt32LE(entry + 120)];
		return (
			size < 4096
				? chain(miniFat, first, (index) => miniStream.subarray(index * 64, (index + 1) * 64))
				: chain(fat, first, sector)
		).subarray(0, size);
	};

	// MSI encodes table names: these are _StringPool, _StringData and Property.
	const pool = stream('\u4840\u3f3f\u4577\u446c\u3e6a\u44b2\u482f');
	const data = stream('\u4840\u3f3f\u4577\u446c\u3b6a\u45e4\u4824');
	const property = stream('\u4840\u4559\u44f2\u4568\u4737');
	const strings = [''];
	for (let at = 4, offset = 0; at < pool.length; at += 4) {
		let length = pool.readUInt16LE(at);
		if (!length && pool.readUInt16LE(at + 2)) length = pool.readUInt32LE((at += 4));
		strings.push(data.toString('latin1', offset, (offset += length)));
	}
	const width = pool.readUInt32LE(0) & 0x80000000 ? 3 : 2;
	const rows = property.length / width / 2;
	for (let row = 0; row < rows; row++)
		if (strings[property.readUIntLE(row * width, width)] === 'ProductVersion')
			return strings[property.readUIntLE((rows + row) * width, width)]!;
	throw new Error('ProductVersion not found');
}
// The download page's own version is 1.1. winget-pkgs uses the version of the Windows 11 22H2+ MSI, without its .0.0.
export default defineShard(async () => {
	const { urls } = await msDownloadCenter({ id: 103324, regex: /^Expedite_packages\.zip$/ });
	const msi = await zipEntry(urls[0]!, 'Expedite_packages/Windows 11 22H2+/UpdHealthTools.msi');

	return {
		version: productVersion(msi).replace(/\.0\.0$/, ''),
		urls: () => urls,
		replace: true,
	};
});

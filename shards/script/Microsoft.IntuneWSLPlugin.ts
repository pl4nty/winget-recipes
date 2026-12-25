import { defineShard } from 'anthelion';

const url =
	'https://github.com/microsoft/shell-intune-samples/raw/refs/heads/master/Linux/WSL/IntuneWSLPluginInstaller/IntuneWSLPluginInstaller.msi';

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
// The MSI reports 1.25.04.0, which winget-pkgs writes as 1.25.4.0.
export default defineShard(async () => {
	const response = await fetch(url);
	if (!response.ok) throw new Error(`${url} returned ${response.status}`);
	const version = productVersion(Buffer.from(await response.arrayBuffer()));

	return {
		version: version.split('.').map(Number).join('.'),
		urls: () => [url],
		replace: true,
	};
});

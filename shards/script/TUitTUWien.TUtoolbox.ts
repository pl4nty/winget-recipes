import { defineShard } from 'anthelion';

const range = async (url: string, start: number, length: number) => {
	const response = await fetch(url, { headers: { Range: `bytes=${start}-${start + length - 1}` } });
	if (response.status !== 206) throw new Error(`No partial content from ${url}: ${response.status}`);
	return new DataView(await response.arrayBuffer());
};

// Reads the installer's VS_FIXEDFILEINFO product version with range requests instead of downloading the whole installer.
const productVersion = async (url: string) => {
	const header = await range(url, 0, 4096);
	const pe = header.getUint32(0x3c, true);
	const table = pe + 24 + header.getUint16(pe + 20, true);
	let rsrc: { address: number; offset: number } | undefined;
	for (let i = 0; i < header.getUint16(pe + 6, true); i++) {
		const entry = table + 40 * i;
		const name = new TextDecoder().decode(new Uint8Array(header.buffer, entry, 8)).replace(/\0+$/, '');
		if (name === '.rsrc') rsrc = { address: header.getUint32(entry + 12, true), offset: header.getUint32(entry + 20, true) };
	}
	if (!rsrc) throw new Error(`No resource section in ${url}`);
	const directory = await range(url, rsrc.offset, 65536);
	const child = (offset: number, id?: number) => {
		const count = directory.getUint16(offset + 12, true) + directory.getUint16(offset + 14, true);
		for (let i = 0; i < count; i++) {
			const entry = offset + 16 + 8 * i;
			if (id === undefined || directory.getUint32(entry, true) === id) return directory.getUint32(entry + 4, true) & 0x7fffffff;
		}
		throw new Error(`No version resource in ${url}`);
	};
	const data = child(child(child(0, 16)));
	const info = await range(url, directory.getUint32(data, true) - rsrc.address + rsrc.offset, directory.getUint32(data + 4, true));
	for (let i = 0; i + 24 <= info.byteLength; i += 4) {
		if (info.getUint32(i, true) !== 0xfeef04bd) continue;
		const [high, low] = [info.getUint32(i + 16, true), info.getUint32(i + 20, true)];
		return [high >>> 16, high & 0xffff, low >>> 16, low & 0xffff];
	}
	throw new Error(`No fixed file info in ${url}`);
};

const base = 'https://swsupport.it.tuwien.ac.at/sw/tools/tutoolbox';

// The history on the page can lag behind the download, so the version comes from the latest installer.
export default defineShard(async () => {
	const version = await productVersion(`${base}/TUToolBox.exe`);

	return {
		version: version.join('.'),
		urls: () => [`${base}/versions/TUToolBox_${version.join('_')}.exe`],
		releaseNotes: { releaseNotesUrl: `${base}/` },
	};
});

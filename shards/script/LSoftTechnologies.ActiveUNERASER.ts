import { defineShard } from 'anthelion';
import { match } from 'anthelion/helpers';

// The product version drops trailing zeros (26), so the first three parts of the file version (26.0.6.0) are used,
// as in earlier versions of the package (25.1.4).
const url = 'https://download.lsoft.net/UNERASER-FREE-Setup.exe';

// Reads a string from the installer's version resource without downloading the whole file.
async function versionString(url: string, name: string) {
	const bytes = async (start: number, length: number) => {
		const response = await fetch(url, { headers: { range: `bytes=${start}-${start + length - 1}` } });
		if (response.status !== 206) throw new Error(`${url} returned ${response.status} for a range request`);
		return Buffer.from(await response.arrayBuffer());
	};
	const header = await bytes(0, 4096);
	const section = header.indexOf('.rsrc\0');
	if (section < 0) throw new Error(`No resource section in ${url}`);
	const resources = await bytes(header.readUInt32LE(section + 20), header.readUInt32LE(section + 16));
	return match(resources.toString('utf16le'), new RegExp(`${name}\\0+(\\d[^\\0]*)`), `No ${name} in ${url}`).groups[0].trim();
}

export default defineShard(async () => {
	const version = (await versionString(url, 'FileVersion')).split('.').slice(0, 3).join('.');

	return {
		version,
		urls: () => [url],
		replace: true,
		releaseNotes: { releaseNotesUrl: 'https://www.uneraser.com/history.htm' },
	};
});

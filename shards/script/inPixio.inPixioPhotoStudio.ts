import { defineShard } from 'anthelion';
import { match } from 'anthelion/helpers';

// The product version has three parts (12.0.0), while the package writes the last two together (12.00).
const url = 'https://filecdn.inpixio.com/Photo_Studio/EN/InPixio_PhotoStudio_EN_NT.exe';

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
	const [major, minor, patch] = (await versionString(url, 'ProductVersion')).split('.');
	const version = `${major}.${minor}${patch}`;

	return {
		version,
		urls: () => [url],
		replace: true,
		releaseNotes: { releaseNotesUrl: 'https://www.inpixio.com/' },
	};
});

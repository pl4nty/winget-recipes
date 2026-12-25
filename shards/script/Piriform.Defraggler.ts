import { defineShard } from 'anthelion';
import { match } from 'anthelion/helpers';

// The version history page blocks automated clients, so the version comes from the unversioned installer (2.22.33.995).
// The package and the versioned download (dfsetup222.exe) use its first two parts.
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
	const fileVersion = await versionString('https://download.ccleaner.com/dfsetup.exe', 'FileVersion');
	const [major, minor] = fileVersion.split('.');

	return {
		version: `${major}.${minor}`,
		urls: () => [`https://download.ccleaner.com/dfsetup${major}${minor}.exe`],
		releaseNotes: { releaseNotesUrl: 'https://www.ccleaner.com/defraggler/version-history' },
	};
});

import { defineShard } from 'anthelion';
import { match } from 'anthelion/helpers';

const base = 'https://download.redeyenetworks.com/logivore/releases';

const bytes = (url: string, start: number, length: number) =>
	fetch(url, { headers: { Range: `bytes=${start}-${start + length - 1}` } })
		.then((response) => response.arrayBuffer())
		.then((buffer) => Buffer.from(buffer).subarray(0, length));

// The vendor site blocks automated clients, but its download host has a "latest" folder with a copy of the
// newest installer. Read ProductVersion from the version resource of that EXE for the versioned URLs.
export default defineShard(async () => {
	const latest = `${base}/latest/logivore-win-x64-setup.exe`;
	const header = await bytes(latest, 0, 4096);
	const section = header.indexOf('.rsrc\0\0\0', 0, 'latin1');
	if (section < 0) throw new Error('No resource section in the latest installer');
	const resources = await bytes(latest, header.readUInt32LE(section + 20), header.readUInt32LE(section + 16));
	const at = resources.indexOf('ProductVersion\0', 0, 'utf16le');
	if (at < 0) throw new Error('No ProductVersion in the latest installer');
	const {
		groups: [version],
	} = match(resources.toString('utf16le', at, at + 128), /^ProductVersion\0+(\d+(?:\.\d+)+)/);

	return {
		version,
		urls: () => ['x64-setup', 'x64-machine-setup', 'arm64-setup', 'arm64-machine-setup'].map((name) => `${base}/${version}/logivore-win-${name}.exe`),
	};
});

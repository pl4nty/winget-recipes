import { defineShard } from 'anthelion';
import { inflateRawSync } from 'node:zlib';

const url = 'https://www.uwe-sieber.de/files/IoctlDecoder.zip';
const entry = 'IoctlDecoder.exe';

// The ProductVersion string is 0.04, which winget-pkgs writes as 0.4.0.0,
// so read the numeric FileVersion (VS_FIXEDFILEINFO) from the exe in the zip, which is under 1 MB.
export default defineShard(async () => {
	const response = await fetch(url);
	if (!response.ok) throw new Error(`GET ${url} returned ${response.status}`);
	const state = response.headers.get('etag');
	if (!state) throw new Error('No ETag header found');

	const zip = Buffer.from(await response.arrayBuffer());
	// The central directory entry holds the sizes and the offset of the local header.
	const central = zip.lastIndexOf(entry) - 46;
	if (central < 0 || zip.readUInt32LE(central) !== 0x02014b50) throw new Error(`${entry} is missing from the zip`);
	const local = zip.readUInt32LE(central + 42);
	const start = local + 30 + zip.readUInt16LE(local + 26) + zip.readUInt16LE(local + 28);
	const data = zip.subarray(start, start + zip.readUInt32LE(central + 20));
	const exe = zip.readUInt16LE(central + 10) === 0 ? data : inflateRawSync(data);

	const info = exe.indexOf(Buffer.from([0xbd, 0x04, 0xef, 0xfe]));
	if (info < 0) throw new Error(`No version resource found in ${entry}`);
	const version = [10, 8, 14, 12].map((offset) => exe.readUInt16LE(info + offset)).join('.');

	return {
		version,
		urls: () => [{ url, architecture: 'x64' as const, nestedInstallerMatches: [entry] }],
		state,
		releaseNotes: { releaseNotesUrl: 'https://www.uwe-sieber.de/misc_tools_e.html#deviceiocontrolcodedecoder' },
		replace: true,
	};
});

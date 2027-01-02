import { defineShard } from 'anthelion';
import { match } from 'anthelion/helpers';
import { inflateRawSync } from 'node:zlib';

const url = 'https://airspy.com/downloads/airspy_adsb_win32.zip';
const entry = 'airspy_adsb.exe';

// Neither the page nor the exe's version resource names a version, so read the string that the exe
// prints ("airspy_adsb v2.2-RC31") from the zip, which is under 1 MB.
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

	const { groups } = match(exe.toString('latin1'), /\0(\d+\.\d+(?:-RC\d+)?)\0/, `No version string found in ${entry}`);
	return {
		version: groups[0],
		urls: () => [{ url, architecture: 'x86' as const, nestedInstallerMatches: [entry] }],
		state,
		replace: true,
	};
});

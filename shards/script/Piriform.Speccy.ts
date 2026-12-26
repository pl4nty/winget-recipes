import { defineShard } from 'anthelion';
import { match } from 'anthelion/helpers';

// The unversioned installer's FileVersion (1.34.0.84) gives the version, packaged as 1.34.84,
// and the name of the versioned copy of the same installer (spsetup134.exe).
export default defineShard(async () => {
	// The version resource is at the start of the file, so the whole installer is not needed.
	const head = await fetch('https://download.ccleaner.com/spsetup.exe', { headers: { range: 'bytes=0-1048575' } });
	const resource = Buffer.from(await head.arrayBuffer()).toString('utf16le');
	const [major, minor, , build] = match(resource, /FileVersion\0+(\d+)\.(\d+)\.(\d+)\.(\d+)/, 'No FileVersion found').groups;

	return {
		version: `${major}.${minor}.${build}`,
		urls: () => [{ url: `https://download.ccleaner.com/spsetup${major}${minor}.exe`, architecture: 'neutral' }],
	};
});

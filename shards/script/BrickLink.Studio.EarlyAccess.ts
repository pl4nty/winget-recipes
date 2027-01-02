import { defineShard } from 'anthelion';
import { match } from 'anthelion/helpers';

const base = 'https://studio.download.bricklink.info/Studio2.0+EarlyAccess';
const file = 'Studio+2.0+EarlyAccess.exe';

// The download page blocks bots, so read the version from the installer. Versions look like 2.26.11_1, and winget-pkgs
// leaves out the build after the underscore. The x86 setup (EarlyAccess_32.exe) stays on an older version.
export default defineShard(async () => {
	// The version resource sits in the first MiB of the setup, stored as UTF-16.
	const response = await fetch(`${base}/${file}`, { headers: { Range: 'bytes=0-1048575' } });
	if (response.status !== 206) throw new Error(`Unexpected status ${response.status}`);
	const header = Buffer.from(await response.arrayBuffer()).toString('utf16le');
	const {
		captures: { version, build },
	} = match(header, /ProductVersion\0+(?<version>\d+(?:\.\d+)+)_(?<build>\d+)/, 'No Studio EarlyAccess version found');

	return {
		version,
		urls: () => [{ url: `${base}/Archive/${version}_${build}/${file}`, architecture: 'x64' }],
		releaseNotes: { releaseNotesUrl: 'https://www.bricklink.com/v3/studio/download.page' },
	};
});

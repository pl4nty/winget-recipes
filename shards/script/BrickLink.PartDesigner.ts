import { defineShard } from 'anthelion';
import { match } from 'anthelion/helpers';

const url = 'https://studio.download.bricklink.info/PartDesigner/PartDesigner.exe';

// The download page blocks bots, so read the version from the installer. Versions look like 2.26.11_2, and winget-pkgs
// leaves out the build after the underscore. The x86 setup (PartDesigner_32.exe) stays on an older version.
export default defineShard(async () => {
	// The version resource sits in the first MiB of the setup, stored as UTF-16.
	const response = await fetch(url, { headers: { Range: 'bytes=0-1048575' } });
	if (response.status !== 206) throw new Error(`Unexpected status ${response.status}`);
	const header = Buffer.from(await response.arrayBuffer()).toString('utf16le');
	const {
		captures: { version, build },
	} = match(header, /ProductVersion\0+(?<version>\d+(?:\.\d+)+)_(?<build>\d+)/, 'No PartDesigner version found');

	return {
		version,
		urls: () => [{ url, architecture: 'x64' }],
		state: `${version}_${build}`,
		replace: true,
		releaseNotes: { releaseNotesUrl: 'https://www.bricklink.com/v3/studio/download.page' },
	};
});

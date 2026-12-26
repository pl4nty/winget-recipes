import { defineShard } from 'anthelion';
import { match } from 'anthelion/helpers';

// The URL is unversioned, but the ZIP starts with its only entry, "MSI Center_2.0.78.0.exe".
// WinGet uses the first three parts of that version.
export default defineShard(async () => {
	const url = 'https://download-2.msi.com/uti_exe/desktop/MSI-Center.zip';
	const head = await fetch(url, { headers: { Range: 'bytes=0-1023' } }).then((response) => response.text());
	const {
		groups: [version],
	} = match(head, /MSI Center_(\d+\.\d+\.\d+)(?:\.\d+)?\.exe/, 'No versioned EXE at the start of the MSI Center ZIP');

	return {
		version,
		urls: () => [{ url, architecture: 'x64', nestedInstallerMatches: ['MSI Center_'] }],
		replace: true,
	};
});

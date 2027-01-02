import { defineShard } from 'anthelion';
import { match } from 'anthelion/helpers';

// The site links only the per-user "latest" setup. The machine-wide Store setup used in winget-pkgs has the
// same version in its file name, so read the version from the latest setup.
export default defineShard(async () => {
	// The version resource sits in the first MiB of the setup, stored as UTF-16.
	const response = await fetch('https://remotedeckapp.com/download/RemoteDeck-Setup-latest.exe', { headers: { Range: 'bytes=0-1048575' } });
	if (response.status !== 206) throw new Error(`Unexpected status ${response.status}`);
	const header = Buffer.from(await response.arrayBuffer()).toString('utf16le');
	const {
		captures: { version },
	} = match(header, /ProductVersion\0+(?<version>\d+(?:\.\d+)+)/, 'No RemoteDeck version found');

	return {
		version,
		urls: () => [{ url: `https://remotedeckapp.com/download/RemoteDeck-Setup-Store-V${version}.exe`, architecture: 'x64' }],
		releaseNotes: { releaseNotesUrl: 'https://remotedeckapp.com/about.html' },
	};
});

import { defineShard } from 'anthelion';

// The archive name is unversioned; the nested installer's file name carries the version, so read
// the zip's central directory from the end of the file instead of downloading the whole archive.
const url = 'https://id.infocamere.it/assets/software/infocameresign_win.zip';

export default defineShard(async () => {
	const response = await fetch(url, { headers: { Range: 'bytes=-65536' } });
	if (!response.ok) throw new Error(`GET ${url} returned ${response.status}`);
	const directory = new TextDecoder('latin1').decode(await response.arrayBuffer());
	const version = /infocameresign_(\d+(?:\.\d+)+)\.exe/i.exec(directory)?.[1];
	if (!version) throw new Error('No versioned infocameresign installer in the archive directory');

	return {
		version,
		// The nested NSIS stub is 32-bit, but it installs the 64-bit application.
		urls: () => [{ url, architecture: 'x64' }],
	};
});

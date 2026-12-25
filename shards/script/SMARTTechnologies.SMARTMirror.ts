import { defineShard } from 'anthelion';

const url = 'https://downloads.smarttech.com/software/smartmirror/win/SMARTMirrorApp.exe';

// The installer's ProductVersion has a build suffix (2.49.1-50571) that winget-pkgs versions leave out.
// The version resource is near the start of the file, so a range request avoids the 170 MB download.
export default defineShard(async () => {
	const response = await fetch(url, { headers: { Range: 'bytes=0-2097151' } });
	if (response.status !== 206) throw new Error(`Range request failed (${response.status}): ${url}`);
	const state = response.headers.get('etag');
	if (!state) throw new Error('No ETag on the SMART Mirror installer');

	const text = Buffer.from(await response.arrayBuffer()).toString('latin1').replaceAll('\0', '');
	const version = /ProductVersion\s*(\d+(?:\.\d+)+)-\d+/.exec(text)?.[1];
	if (!version) throw new Error('No ProductVersion in the SMART Mirror installer');

	return { version, urls: () => [url], state, replace: true };
});

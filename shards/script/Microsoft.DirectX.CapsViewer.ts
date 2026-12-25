import { defineShard } from 'anthelion';
import { getLatestReleaseFromRedirect } from 'anthelion/github';

/** ProductVersion from the version resource of an exe. Embedded files can have their own, which come first. */
function productVersion(exe: Buffer) {
	const at = exe.lastIndexOf('ProductVersion\0', undefined, 'utf16le');
	const version = /^\0*(\d+(?:\.\d+)+)/.exec(exe.toString('utf16le', at + 30, at + 100))?.[1];
	if (at < 0 || !version) throw new Error('ProductVersion not found');
	return version;
}

// Tags name only the month (feb2022). winget-pkgs uses the first three parts of the file's product version.
export default defineShard(async () => {
	const { rawTag } = await getLatestReleaseFromRedirect({ owner: 'microsoft', repo: 'DxCapsViewer' });
	const url = `https://github.com/microsoft/DxCapsViewer/releases/download/${rawTag}/dxcapsviewer.exe`;
	const response = await fetch(url);
	if (!response.ok) throw new Error(`${url} returned ${response.status}`);
	const version = productVersion(Buffer.from(await response.arrayBuffer()));

	return {
		version: version.split('.').slice(0, 3).join('.'),
		urls: () => [url],
		releaseNotes: { source: 'github', owner: 'microsoft', repo: 'DxCapsViewer', tag: rawTag },
	};
});

import { defineShard } from 'anthelion';
import { getLatestReleaseFromRedirect } from 'anthelion/github';

export default defineShard(async () => {
	// winget-pkgs keeps the v of the tag in the package version
	const { rawTag } = await getLatestReleaseFromRedirect({ owner: 'Bionus', repo: 'imgbrd-grabber' });

	return {
		version: rawTag,
		urls: () => [`https://github.com/Bionus/imgbrd-grabber/releases/download/${rawTag}/Grabber_${rawTag}_x64.exe`],
		releaseNotes: { source: 'github', owner: 'Bionus', repo: 'imgbrd-grabber', tag: rawTag },
	};
});

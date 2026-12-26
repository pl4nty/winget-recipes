import { defineShard } from 'anthelion';
import { getLatestRelease } from 'anthelion/github';
import { match } from 'anthelion/helpers';

// Tags (fmuapi12-3) name the archives (12-3-x64-win.zip); the release title carries the full version (12.3.1).
export default defineShard(async () => {
	const release = await getLatestRelease({ owner: 'shrayky', repo: 'FMU-API', useLatestEndpoint: true });
	const {
		groups: [archive],
	} = match(release.rawTag, /^fmuapi(\d+-\d+)$/i, `Unexpected FMU-API tag ${release.rawTag}`);
	const {
		groups: [version],
	} = match(release.title, /(\d+\.\d+\.\d+)/, `No version in FMU-API release title ${release.title}`);
	const base = `https://github.com/shrayky/FMU-API/releases/download/${release.rawTag}/${archive}`;

	return {
		version,
		urls: () => [`${base}-x64-win.zip`, `${base}-x86-win.zip`],
		releaseNotes: { source: 'github', owner: 'shrayky', repo: 'FMU-API', tag: release.rawTag },
	};
});

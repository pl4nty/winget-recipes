import { defineShard } from 'anthelion';
import { getLatestRelease } from 'anthelion/github';

const url = 'https://github.com/OldUnreal/FullGameInstallers/releases/download/windows-game-installers/Unreal_Gold.exe';

// The installer URL is unversioned, so its ETag tracks rebuilds. The version is the numeric part
// of the newest OldUnreal patch tag (v227k_15 is packaged as 227).
export default defineShard(async () => {
	const { version } = await getLatestRelease({
		owner: 'OldUnreal',
		repo: 'Unreal-testing',
		kind: 'all',
		tagRegex: '(?<=^v?\\d+)[a-z].*$',
	});
	const response = await fetch(url, { method: 'HEAD' });
	const state = response.headers.get('etag');
	if (!response.ok || !state) throw new Error(`No ETag for ${url} (${response.status})`);

	return {
		version,
		urls: () => [url],
		state,
		releaseNotes: { source: 'github', owner: 'OldUnreal', repo: 'FullGameInstallers', tag: 'windows-game-installers' },
		replace: true,
	};
});

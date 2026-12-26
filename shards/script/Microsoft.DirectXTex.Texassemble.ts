import { defineShard } from 'anthelion';
import { getLatestRelease } from 'anthelion/github';

// Tags name only the month (may2026) and the file version can be a day late (2026.5.8.1), so winget-pkgs uses the
// date in the release title (May 7, 2026).
export default defineShard(async () => {
	const release = await getLatestRelease({
		owner: 'microsoft',
		repo: 'DirectXTex',
		useLatestEndpoint: true,
		assetRegex: '^texassemble(?:_arm64)?\\.exe$',
	});
	const date = new Date(`${/[A-Z][a-z]+ \d{1,2}, \d{4}/.exec(release.title ?? '')?.[0]} UTC`);
	if (Number.isNaN(date.getTime())) throw new Error(`No release date in title "${release.title}"`);

	return {
		version: `${date.getUTCFullYear()}.${date.getUTCMonth() + 1}.${date.getUTCDate()}`,
		urls: release.urls,
		releaseNotes: { source: 'github', owner: 'microsoft', repo: 'DirectXTex', tag: release.rawTag },
	};
});

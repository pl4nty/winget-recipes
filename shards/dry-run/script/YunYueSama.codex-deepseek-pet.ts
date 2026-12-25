import { defineShard } from 'anthelion';
import { githubClient } from 'anthelion/config';

// GitHub's release order and prerelease flags don't follow the version (preview.10 came after preview.1),
// so take the greatest version that has the Windows installer.
export default defineShard(async () => {
	const { data: releases } = await githubClient.rest.repos.listReleases({
		owner: 'YunYueSama',
		repo: 'codex-deepseek-pet',
		per_page: 100,
	});

	const [latest] = releases
		.filter((release) => !release.draft)
		.flatMap((release) => {
			const version = release.tag_name.replace(/^v/i, '');
			const asset = release.assets.find(({ name }) => name === `codex-deepseek-pet-Setup-${version}-x64.exe`);
			return asset ? [{ version, url: asset.browser_download_url }] : [];
		})
		.sort((a, b) => Bun.semver.order(b.version, a.version));
	if (!latest) {
		throw new Error('No codex-deepseek-pet release with a Windows installer found');
	}

	return { version: latest.version, urls: () => [latest.url] };
});

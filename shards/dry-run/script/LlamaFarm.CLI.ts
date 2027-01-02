import { defineShard } from 'anthelion';
import { githubClient } from 'anthelion/config';

// Some releases have no arm64 build, so take the newest stable release that has both.
export default defineShard(async () => {
	const { data: releases } = await githubClient.rest.repos.listReleases({
		owner: 'llama-farm',
		repo: 'llamafarm',
		per_page: 100,
	});

	for (const release of releases) {
		if (release.draft || release.prerelease || !/^v\d+\.\d+\.\d+/.test(release.tag_name)) continue;
		const assets = ['lf-windows-amd64.exe', 'lf-windows-arm64.exe'].map((name) =>
			release.assets.find((asset) => asset.name === name),
		);
		if (!assets.every((asset) => asset !== undefined)) continue;

		return {
			version: release.tag_name.replace(/^v/, ''),
			urls: () => assets.map((asset) => asset.browser_download_url),
			releaseNotes: { source: 'github', owner: 'llama-farm', repo: 'llamafarm', tag: release.tag_name },
		};
	}

	throw new Error('No LlamaFarm release with amd64 and arm64 builds found');
});

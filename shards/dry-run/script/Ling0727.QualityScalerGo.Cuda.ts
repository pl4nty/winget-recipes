import { defineShard } from 'anthelion';
import { githubClient } from 'anthelion/config';

// Not every release has a CUDA installer, and api-sort skips release candidates,
// so take the newest release that has one.
export default defineShard(async () => {
	const { data: releases } = await githubClient.rest.repos.listReleases({
		owner: 'Ling0727-ai',
		repo: 'qs-go-website',
		per_page: 100,
	});

	for (const release of releases) {
		if (release.draft || !/^v\d+\.\d+\.\d+/.test(release.tag_name)) continue;
		const asset = release.assets.find((asset) => /^QualityScaler-Go-.+-onnx-cuda-win-amd64-wails-setup\.exe$/.test(asset.name));
		if (!asset) continue;

		return {
			version: release.tag_name.replace(/^v/, ''),
			urls: () => [asset.browser_download_url],
			releaseNotes: { source: 'github', owner: 'Ling0727-ai', repo: 'qs-go-website', tag: release.tag_name },
		};
	}

	throw new Error('No QualityScaler-Go release with a CUDA installer found');
});

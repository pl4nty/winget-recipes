// Not every release has a CUDA installer, and api-sort skips release candidates,
// so take the newest release that has one.
export default defineShard({
	strategy: async () => {
		const { data: releases } = await Anthelion.github.rest.repos.listReleases({
			owner: 'Ling0727-ai',
			repo: 'qs-go-website',
			per_page: 100,
		});

		for (const release of releases) {
			if (release.draft || !/^v\d+\.\d+\.\d+/.test(release.tag_name)) continue;
			const asset = release.assets.find((asset) =>
				/^QualityScaler-Go-.+-onnx-cuda-win-amd64-wails-setup\.exe$/.test(asset.name),
			);
			if (!asset) continue;

			return { version: release.tag_name.replace(/^v/, ''), data: { asset, release } };
		}

		throw new Error('No QualityScaler-Go release with a CUDA installer found');
	},
	urls: ({ data: { asset } }) => [asset.browser_download_url],
	releaseNotes: ({ data: { release } }) => ({
		source: 'github',
		owner: 'Ling0727-ai',
		repo: 'qs-go-website',
		tag: release.tag_name,
	}),
});

// Some releases have no Windows zip, and all versions are alphas, which api-sort skips,
// so take the newest release that has it.
export default defineShard({
	strategy: async () => {
		const { data: releases } = await Anthelion.github.rest.repos.listReleases({
			owner: 'GrangerHub',
			repo: 'tremulous',
			per_page: 100,
		});

		for (const release of releases) {
			if (release.draft || !/^v\d+\.\d+\.\d+/.test(release.tag_name)) continue;
			const asset = release.assets.find((asset) =>
				/^tremulous-v.+-Windows32\.zip$/.test(asset.name),
			);
			if (!asset) continue;

			return { version: release.tag_name.replace(/^v/, ''), data: { asset, release } };
		}

		throw new Error('No Tremulous release with a Windows32 zip found');
	},
	urls: ({ data: { asset } }) => [asset.browser_download_url],
	releaseNotes: ({ data: { release } }) => ({
		source: 'github',
		owner: 'GrangerHub',
		repo: 'tremulous',
		tag: release.tag_name,
	}),
});

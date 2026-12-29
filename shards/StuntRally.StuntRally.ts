// Not every release ships a Windows installer, so take the newest stable release that does.
export default defineShard({
	strategy: async () => {
		const { data: releases } = await Anthelion.github.rest.repos.listReleases({
			owner: 'stuntrally',
			repo: 'stuntrally3',
			per_page: 20,
		});
		const stable = releases.filter((release) => !release.draft && !release.prerelease);
		for (const release of stable) {
			const installer = release.assets.find((asset) => /installer.*\.exe$/i.test(asset.name));
			if (installer) {
				return { version: release.tag_name.replace(/^v/, ''), data: { installer, release } };
			}
		}
		throw new Error('No release with a Windows installer found');
	},
	urls: ({ data: { installer } }) => [
		{ url: installer.browser_download_url, overrides: { Architecture: 'x64' } },
	],
	releaseNotes: ({ data: { release } }) => ({
		source: 'github',
		owner: 'stuntrally',
		repo: 'stuntrally3',
		tag: release.tag_name,
	}),
});

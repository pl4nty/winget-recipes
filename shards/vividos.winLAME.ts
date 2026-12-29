// Release tags are named by year (winlame-2024-release-1); the version is only in the MSI asset name.
export default defineShard({
	strategy: async () => {
		const release = await Anthelion.getLatestRelease({
			owner: 'vividos',
			repo: 'winLAME',
			useLatestEndpoint: true,
		});
		const asset = release.assets.find((a) => /^winLAME-Setup-\d+(?:\.\d+)+\.msi$/.test(a.name));
		if (!asset) throw new Error(`No winLAME-Setup-<version>.msi asset on ${release.rawTag}`);
		const version = asset.name.replace(/^winLAME-Setup-/, '').replace(/\.msi$/, '');

		return { version, data: { asset, release } };
	},
	urls: ({ data: { asset } }) => [asset.browser_download_url],
	releaseNotes: ({ data: { release } }) => ({
		source: 'github',
		owner: 'vividos',
		repo: 'winLAME',
		tag: release.rawTag,
	}),
});

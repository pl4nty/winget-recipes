// Tags are Build-<major>.<minor>.<build>; the package version (with the revision)
// is only in the asset name, e.g. VirtualSpace-1.1.1786.374-Full.msi. GitHub's latest
// release lags behind the newest build, so the greatest tag is taken.
export default defineShard({
	strategy: async () => {
		const release = await Anthelion.getLatestRelease({
			owner: 'newlooper',
			repo: 'VirtualSpace',
			kind: 'all',
			tagRegex: /^Build-/,
			sortByVersion: true,
		});

		const asset = release.assets.find((asset) =>
			/^VirtualSpace-\d+(?:\.\d+)+-Full\.msi$/.test(asset.name),
		);
		if (!asset) throw new Error('No VirtualSpace-<version>-Full.msi asset in the latest release');
		const version = asset.name.replace(/^VirtualSpace-/, '').replace(/-Full\.msi$/, '');

		return { version, data: { asset, release } };
	},
	urls: ({ data: { asset } }) => [asset.browser_download_url],
	releaseNotes: ({ data: { release } }) => ({
		source: 'github',
		owner: 'newlooper',
		repo: 'VirtualSpace',
		tag: release.rawTag,
	}),
});

// Release tags are bare digits (1808 for 1.80.8), so read the version from the Windows zip's name.
export default defineShard({
	strategy: async () => {
		const release = await Anthelion.getLatestRelease({ owner: 'effekseer', repo: 'Effekseer' });
		const asset = release.assets.find((a) => /^Effekseer\d+(?:\.\d+)+Win\.zip$/.test(a.name));
		if (!asset) throw new Error(`No Effekseer<version>Win.zip asset on ${release.rawTag}`);
		const version = asset.name.replace(/^Effekseer/, '').replace(/Win\.zip$/, '');

		return { version, data: { asset, release } };
	},
	urls: ({ data: { asset } }) => [
		{ url: asset.browser_download_url, overrides: { Architecture: 'x64' } },
	],
	releaseNotes: ({ data: { release } }) => ({
		source: 'github',
		owner: 'effekseer',
		repo: 'Effekseer',
		tag: release.rawTag,
		cleanup: false,
	}),
});

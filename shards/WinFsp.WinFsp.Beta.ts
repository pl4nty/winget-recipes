// Beta tags such as v2.1B2 differ from the package version, which is the MSI's build number.
export default defineShard({
	strategy: async () => {
		const release = await Anthelion.getLatestRelease({
			owner: 'winfsp',
			repo: 'winfsp',
			kind: 'prerelease',
			assetRegex: /^winfsp-\d+(?:\.\d+)+\.msi$/i,
		});
		const [url] = release.urls();
		const {
			groups: [version],
		} = Anthelion.match(url, /winfsp-(\d+(?:\.\d+)+)\.msi$/i, `No WinFsp MSI in ${release.rawTag}`);

		return { version, data: { url } };
	},
	urls: ({ data: { url } }) => [url!],
});

// The release tag has no version. The exe reports 6.2.1.0, which winget-pkgs writes as 6.2.1.
export default defineShard({
	strategy: async () => {
		const { rawTag } = await Anthelion.getLatestReleaseFromRedirect({
			owner: 'lamquangminh',
			repo: 'EVKey',
		});
		const url = `https://github.com/lamquangminh/EVKey/releases/download/${rawTag}/EVKey.zip`;
		const { versions } = await Anthelion.komac.analyzeInstaller({
			url,
			nestedInstallerMatches: ['EVKey64.exe'],
		});
		if (!versions.product) throw new Error('No product version in EVKey64.exe');

		return { version: versions.product.replace(/^(\d+\.\d+\.\d+)\.0$/, '$1'), data: { url } };
	},
	urls: ({ data: { url } }) => [url],
	replace: true,
});

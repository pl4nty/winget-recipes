export default defineShard({
	strategy: async () => {
		const { data: releases } = await Anthelion.github.rest.repos.listReleases({
			owner: 'femtoCommunity',
			repo: 'LegendUtil',
		});
		const url = releases
			.flatMap(({ assets }) => assets)
			.find(({ name }) => name === 'LegendUtil_Setup.exe')?.browser_download_url;
		if (!url) throw new Error('No LegendUtil_Setup.exe found');
		const { versions } = await Anthelion.komac.analyzeInstaller({ url });
		if (!versions.product) throw new Error('The installer has no product version');

		// 0.4.1-beta.0 is published as 0.4.1-beta
		return { version: versions.product.replace(/\.0$/, ''), data: { url } };
	},
	urls: ({ data: { url } }) => [url],
});

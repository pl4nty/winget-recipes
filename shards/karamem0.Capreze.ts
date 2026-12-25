export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'karamem0',
		repo: 'capreze',
	},
	urls: [
		{
			url: 'https://stcapreze9b75e7.blob.core.windows.net/msi/capreze_{version}.msi',
			overrides: {
				Architecture: 'neutral',
			},
		},
	],
});

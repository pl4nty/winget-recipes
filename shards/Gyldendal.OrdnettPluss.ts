export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.ordnett.no/programvare',
		regex: /updates\/ordnettpluss-(?<version>\d+(?:\.\d+)+)\.msi/i,
	},
	urls: [
		{
			url: 'https://stordnettplussprod.blob.core.windows.net/updates/ordnettpluss-{version}.msi',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});

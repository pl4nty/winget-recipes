export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		{
			url: 'https://cloud.stellarinfo.com/StellarRepairforOutlook-Professional.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	state: {
		source: 'response-header',
		url: 'https://cloud.stellarinfo.com/StellarRepairforOutlook-Professional.exe',
		header: 'etag',
	},
	replace: true,
});

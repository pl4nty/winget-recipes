export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		{
			url: 'https://cloud.stellarinfo.com/StellarRepairforActiveDirectory.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	state: {
		source: 'response-header',
		url: 'https://cloud.stellarinfo.com/StellarRepairforActiveDirectory.exe',
		header: 'etag',
	},
	replace: true,
});

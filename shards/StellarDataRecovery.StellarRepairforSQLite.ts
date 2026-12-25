export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		{
			url: 'https://cloud.stellarinfo.com/demo/StellarRepairforSQLite.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	state: {
		source: 'response-header',
		url: 'https://cloud.stellarinfo.com/demo/StellarRepairforSQLite.exe',
		header: 'etag',
	},
	replace: true,
});

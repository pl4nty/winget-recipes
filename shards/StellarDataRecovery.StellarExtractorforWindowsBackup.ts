export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		{
			url: 'https://cloud.stellarinfo.com/StellarExtractorforWindowsBackup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	state: {
		source: 'response-header',
		url: 'https://cloud.stellarinfo.com/StellarExtractorforWindowsBackup.exe',
		header: 'etag',
	},
	replace: true,
});

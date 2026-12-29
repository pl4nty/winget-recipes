export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		{
			url: 'https://download.binarymark.com/packages/pid0160506t.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	state: {
		source: 'response-header',
		url: 'https://download.binarymark.com/packages/pid0160506t.exe',
		header: 'etag',
	},
	releaseNotes: {
		releaseNotesUrl: 'https://www.binarymark.com/products/batch-image-processor',
	},
	replace: true,
});

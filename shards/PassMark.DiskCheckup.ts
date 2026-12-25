export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		{
			url: 'https://www.passmark.com/downloads/diskcheckup.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
	state: {
		source: 'response-header',
		url: 'https://www.passmark.com/downloads/diskcheckup.exe',
		header: 'etag',
	},
	replace: true,
});

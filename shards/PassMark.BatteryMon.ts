export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.passmark.com/products/batmon/',
		regex: /Versions:<\/strong> V(\d+\.\d+) build/i,
	},
	urls: [
		{
			url: 'https://www.passmark.com/downloads/batmon.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
	state: {
		source: 'response-header',
		url: 'https://www.passmark.com/downloads/batmon.exe',
		header: 'etag',
	},
	replace: true,
});

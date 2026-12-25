export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		{
			url: 'https://cf-dl.datto.com/dwa/DattoWindowsAgent.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
	state: {
		source: 'response-header',
		url: 'https://cf-dl.datto.com/dwa/DattoWindowsAgent.exe',
		header: 'etag',
	},
	replace: true,
});

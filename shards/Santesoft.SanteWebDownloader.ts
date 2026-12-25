export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		{
			url: 'https://www.santesoft.com/files/win/sante_web_downloader.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	state: {
		source: 'response-header',
		url: 'https://www.santesoft.com/files/win/sante_web_downloader.exe',
		header: 'last-modified',
	},
	replace: true,
});

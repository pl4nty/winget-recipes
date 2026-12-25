export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		{
			url: 'https://dl.devmate.com/com.macpaw.win.Encrypto/EncryptoforWin.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	state: {
		source: 'response-header',
		url: 'https://dl.devmate.com/com.macpaw.win.Encrypto/EncryptoforWin.exe',
		header: 'etag',
	},
	replace: true,
});

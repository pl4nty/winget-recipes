export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		{
			url: 'https://www.password-depot.de/download/v19/pwdsrv19.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});

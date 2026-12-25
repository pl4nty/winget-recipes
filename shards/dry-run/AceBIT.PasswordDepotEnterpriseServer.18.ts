export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		{
			url: 'https://www.password-depot.de/download/v18/pwdsrv18.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});

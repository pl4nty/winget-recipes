export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		{
			url: 'https://download.itopvpn.com/dl/itop-private-browser-setup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	replace: true,
});

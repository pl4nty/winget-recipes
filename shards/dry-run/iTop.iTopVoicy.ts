export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		{
			url: 'https://download.itopupdate.com/dl/itop-voicy-setup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	replace: true,
});

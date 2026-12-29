export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		{
			url: 'https://download.itopupdate.com/dl/itop-screen-recorder-setup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	replace: true,
});

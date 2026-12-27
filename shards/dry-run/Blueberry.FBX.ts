export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		{
			url: 'https://files.flashbackrecorder.com/bbfbx.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	replace: true,
});

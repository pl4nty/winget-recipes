export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		{
			url: 'https://files.vovsoft.com/compare-two-texts.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
		'https://files.vovsoft.com/compare-two-texts-portable.zip',
	],
	replace: true,
});

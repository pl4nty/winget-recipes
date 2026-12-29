export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		{
			url: 'https://files.vovsoft.com/batch-image-upscaler.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
		'https://files.vovsoft.com/batch-image-upscaler-portable.zip',
	],
	replace: true,
});

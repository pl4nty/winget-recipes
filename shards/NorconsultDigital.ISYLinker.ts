export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		{
			url: 'https://norconsultdigital.no/media/it3novp3/linker12100_32bit_setup.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
	state: {
		source: 'response-header',
		url: 'https://norconsultdigital.no/media/it3novp3/linker12100_32bit_setup.exe',
		header: 'etag',
	},
	replace: true,
});

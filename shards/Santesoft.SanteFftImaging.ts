export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		{
			url: 'https://www.santesoft.com/files/win/sante_fft_imaging.zip',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	state: {
		source: 'response-header',
		url: 'https://www.santesoft.com/files/win/sante_fft_imaging.zip',
		header: 'last-modified',
	},
	replace: true,
});

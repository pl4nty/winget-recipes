export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		{
			url: 'https://www.flawlesswidescreen.org/fws/fws_setup_x64.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
		{
			url: 'https://flawlesswidescreen.org/fws/flawlesswidescreen_x64.zip',
			overrides: {
				Architecture: 'x64',
			},
		},
		{
			url: 'https://www.flawlesswidescreen.org/fws/fws_setup.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
		{
			url: 'https://flawlesswidescreen.org/fws/flawlesswidescreen.zip',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
	state: {
		source: 'response-header',
		url: 'https://www.flawlesswidescreen.org/fws/fws_setup_x64.exe',
		header: 'etag',
	},
	replace: true,
});

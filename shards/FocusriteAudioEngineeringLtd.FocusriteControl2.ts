export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		{
			url: 'https://releases.focusrite.com/com.focusrite.focusrite-control/latest/Focusrite-Control-2.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	state: {
		source: 'response-header',
		url: 'https://releases.focusrite.com/com.focusrite.focusrite-control/latest/Focusrite-Control-2.exe',
		header: 'etag',
	},
	replace: true,
});

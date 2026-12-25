export default defineShard({
	strategy: 'static',
	version: {
		source: 'file',
	},
	urls: [
		{
			url: 'https://www.coolutils.com/Downloads/CoolutilsConverter.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	state: {
		source: 'response-header',
		url: 'https://www.coolutils.com/Downloads/CoolutilsConverter.exe',
		header: 'etag',
	},
	replace: true,
});

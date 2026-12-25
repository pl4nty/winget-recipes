export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		{
			url: 'https://api.1sj.tv/mainpage/downloadProgram?type=3',
			overrides: {
				Architecture: 'x86',
			},
		},
		{
			url: 'https://api.1sj.tv/mainpage/downloadProgram?type=5',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	state: {
		source: 'response-header',
		url: 'https://api.1sj.tv/mainpage/downloadProgram?type=5',
		header: 'etag',
	},
});

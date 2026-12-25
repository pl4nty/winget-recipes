export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		{
			url: 'https://static.jiocloud.com/dclient/windows/JioAICloud.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	state: {
		source: 'response-header',
		url: 'https://static.jiocloud.com/dclient/windows/JioAICloud.exe',
		header: 'etag',
	},
	replace: true,
});

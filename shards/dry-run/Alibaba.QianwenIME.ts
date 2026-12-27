export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://ime.qianwen.com/api/download-config',
		path: 'platforms.windows.version',
	},
	urls: ['platforms.windows.url'],
});

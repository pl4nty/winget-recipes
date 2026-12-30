export default defineShard({
	strategy: 'static',
	version: {
		source: 'file',
	},
	urls: ['https://download.amazongames.com/AmazonGamesSetup.exe'],
	state: {
		source: 'response-header',
		url: 'https://download.amazongames.com/AmazonGamesSetup.exe',
		header: 'etag',
	},
});

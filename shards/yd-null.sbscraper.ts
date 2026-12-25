export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'yd-null',
		repo: 'sbscraper',
	},
	urls: ['https://github.com/yd-null/sbscraper/releases/download/v{version}/sbscraper-windows.zip'],
});

export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'AwesomeDog',
		repo: 'infinite-rss-reader',
	},
	urls: [
		'https://github.com/AwesomeDog/infinite-rss-reader/releases/download/{github.rawTag}/infrss-server-windows.exe',
	],
});

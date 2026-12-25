export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'oeyoews',
		repo: 'tiddlywiki-app',
	},
	urls: [
		'https://github.com/oeyoews/tiddlywiki-app/releases/download/v{version}/tiddlywiki-app-{version}.exe',
	],
});

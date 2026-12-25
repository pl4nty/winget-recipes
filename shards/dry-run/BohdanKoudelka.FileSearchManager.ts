export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'KoudelkaB',
		repo: 'win-search',
	},
	urls: [
		'https://github.com/KoudelkaB/win-search/releases/download/v{version}/FileSearchManager-Setup-{version}.exe',
	],
});

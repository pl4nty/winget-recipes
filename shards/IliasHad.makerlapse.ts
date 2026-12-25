export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'IliasHad',
		repo: 'makerlapse-app',
	},
	urls: [
		'https://github.com/IliasHad/makerlapse-app/releases/download/{github.rawTag}/Makerlapse.exe',
	],
});

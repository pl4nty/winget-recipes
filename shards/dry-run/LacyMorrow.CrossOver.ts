export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'lacymorrow',
		repo: 'crossover',
	},
	urls: [
		'https://github.com/lacymorrow/crossover/releases/download/v{version}/CrossOver-{version}.exe',
	],
});

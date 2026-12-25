export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'exelearning',
		repo: 'exelearning',
	},
	urls: [
		'https://github.com/exelearning/exelearning/releases/download/v{version}/eXeLearning-Setup-{version}.exe',
	],
});

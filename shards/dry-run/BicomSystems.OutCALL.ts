export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'bicomsystems',
		repo: 'outcall2',
	},
	urls: [
		'https://github.com/bicomsystems/outcall2/releases/download/v{version}/OutCALL-{version}.exe',
	],
});

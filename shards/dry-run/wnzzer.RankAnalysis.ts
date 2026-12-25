export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'wnzzer',
		repo: 'rank-analysis',
	},
	urls: [
		'https://github.com/wnzzer/rank-analysis/releases/download/v{version}/rank-analysis-{version}-setup.exe',
	],
});

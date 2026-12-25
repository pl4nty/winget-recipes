export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'henrypp',
		repo: 'memreduct',
		tagRegex: /^\./,
	},
	urls: [
		'https://github.com/henrypp/memreduct/releases/download/{github.rawTag}/memreduct-{version}-setup.exe',
	],
});

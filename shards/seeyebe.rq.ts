export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'dmarawan',
		repo: 'fq',
	},
	urls: [
		'https://github.com/dmarawan/fq/releases/download/v{version}/rq.exe',
	],
});

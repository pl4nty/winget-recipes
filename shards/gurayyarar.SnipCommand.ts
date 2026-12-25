export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'gurayyarar',
		repo: 'SnipCommand',
	},
	urls: [
		'https://github.com/gurayyarar/SnipCommand/releases/download/{github.rawTag}/SnipCommand-{version}.exe',
	],
});

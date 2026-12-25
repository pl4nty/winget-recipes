export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'markolo10',
		repo: 'convo-releases',
	},
	urls: [
		'https://github.com/markolo10/convo-releases/releases/download/{github.rawTag}/convo-setup.exe',
	],
});

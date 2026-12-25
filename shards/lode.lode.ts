export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'lodeapp',
		repo: 'lode',
	},
	urls: [
		'https://github.com/lodeapp/lode/releases/download/{github.rawTag}/Lode-Setup-{version}.exe',
	],
});

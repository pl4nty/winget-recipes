export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'cerebroapp',
		repo: 'cerebro',
	},
	urls: [
		'https://github.com/cerebroapp/cerebro/releases/download/{github.rawTag}/Cerebro-{version}.exe',
	],
});

export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'binance',
		repo: 'desktop',
	},
	urls: [
		'https://github.com/binance/desktop/releases/download/{github.rawTag}/binance-setup-{version}.exe',
	],
});

export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ethereum',
		repo: 'grid',
	},
	urls: [
		'https://github.com/ethereum/grid/releases/download/{github.rawTag}/Grid-Setup-{version}.exe',
	],
});

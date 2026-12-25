export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Matt-17',
		repo: 'QTiles',
	},
	urls: ['https://github.com/Matt-17/QTiles/releases/download/v{version}/QTiles-{version}-x64.msi'],
});

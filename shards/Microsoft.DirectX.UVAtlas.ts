export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'microsoft',
		repo: 'UVAtlas',
	},
	urls: ['https://github.com/microsoft/UVAtlas/releases/download/{github.rawTag}/uvatlastool.exe'],
	version: {
		source: 'product',
	},
});

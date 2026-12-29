export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'product',
	},
	github: {
		owner: 'Abbaskhurram255',
		repo: 'hindCPlusPlus',
		method: 'api-latest',
		assetRegex: /^kMusicPlayer\.exe$/i,
	},
});

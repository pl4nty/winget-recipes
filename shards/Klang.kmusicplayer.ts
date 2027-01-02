export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Abbaskhurram255',
		repo: 'hindCPlusPlus',
		method: 'api-list',
		kind: 'all',
		assetRegex: /^kMusicPlayer\.exe$/,
	},
	version: {
		source: 'product',
	},
});

export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'display',
	},
	github: {
		owner: 'Egezenn',
		repo: 'dota2-minify',
		assetRegex: /^Minify-Setup-v[\d.]+\.exe$/i,
	},
});

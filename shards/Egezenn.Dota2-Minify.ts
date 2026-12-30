export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'display',
	},
	github: {
		owner: 'Egezenn',
		repo: 'dota2-minify',
		method: 'api-latest',
		assetRegex: /^Minify-Setup-v[\d.]+\.exe$/i,
	},
});

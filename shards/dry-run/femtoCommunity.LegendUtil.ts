export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'product',
	},
	github: {
		owner: 'femtoCommunity',
		repo: 'LegendUtil',
		method: 'api-latest',
		assetRegex: /^LegendUtil_Setup\.exe$/i,
	},
});

export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'product',
	},
	github: {
		owner: 'drsounds',
		repo: 'swimfit',
		method: 'api-latest',
		assetRegex: /^swimfit\.exe$/i,
	},
});

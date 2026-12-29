export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'product',
	},
	github: {
		owner: 'dantmnf',
		repo: 'MHC2',
		method: 'api-latest',
		assetRegex: /^MHC\d+Gen\.zip$/i,
	},
});

export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'dantmnf',
		repo: 'MHC2',
		method: 'api-list',
		kind: 'all',
		assetRegex: /^MHC2Gen\.zip$/,
	},
	version: {
		source: 'product',
	},
});

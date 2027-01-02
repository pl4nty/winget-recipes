export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'product',
	},
	github: {
		owner: 'svr2kos2',
		repo: 'TaskmgrPlayer',
		method: 'api-latest',
		assetRegex: /^TaskmgrPlayer\.zip$/i,
	},
});

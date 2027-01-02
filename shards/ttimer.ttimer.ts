export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'product',
	},
	github: {
		owner: 'MaxCoteLeKing',
		repo: 'ttimer',
		method: 'api-latest',
		assetRegex: /^ttimer\.zip$/i,
	},
});

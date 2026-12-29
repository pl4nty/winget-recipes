export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'electron',
		repo: 'electron',
		method: 'api-list',
		tagRegex: /^v?(?=45\.)/,
		perPage: 100,
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.zip$/i,
	},
});

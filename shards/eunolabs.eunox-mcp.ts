export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'eunolabs',
		repo: 'eunox',
		method: 'api-list',
		kind: 'all',
		perPage: 100,
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.zip$/i,
	},
});

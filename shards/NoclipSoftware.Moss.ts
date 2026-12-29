export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'kevinmkchin',
		repo: 'moss',
		method: 'api-list',
		kind: 'all',
		perPage: 100,
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.zip$/i,
	},
});

export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'huxingyi',
		repo: 'dust3d',
		method: 'api-list',
		kind: 'prerelease',
		perPage: 100,
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.zip$/i,
	},
});

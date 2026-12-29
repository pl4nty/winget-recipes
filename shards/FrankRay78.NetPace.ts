export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'FrankRay78',
		repo: 'NetPace',
		method: 'api-list',
		kind: 'all',
		perPage: 100,
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.zip$/i,
	},
});

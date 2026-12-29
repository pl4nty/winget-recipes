export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tekdt',
		repo: 'sezoybin',
		method: 'api-list',
		kind: 'prerelease',
		perPage: 100,
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.msi$/i,
	},
});

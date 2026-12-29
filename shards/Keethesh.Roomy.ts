export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'keethesh',
		repo: 'roomy-releases',
		method: 'api-list',
		kind: 'prerelease',
		perPage: 100,
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.exe$/i,
	},
});

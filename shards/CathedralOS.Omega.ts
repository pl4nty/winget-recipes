export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'CathedralOS',
		repo: 'Omega',
		method: 'api-list',
		kind: 'prerelease',
		perPage: 100,
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.zip$/i,
	},
});

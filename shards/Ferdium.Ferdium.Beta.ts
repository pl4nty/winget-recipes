export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ferdium',
		repo: 'ferdium-app',
		method: 'api-list',
		kind: 'prerelease',
		perPage: 100,
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.exe$/i,
	},
});

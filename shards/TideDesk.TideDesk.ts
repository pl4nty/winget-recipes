export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'cristiangirlea',
		repo: 'tidedesk',
		method: 'api-list',
		kind: 'prerelease',
		perPage: 100,
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.zip$/i,
	},
});

export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'CircleCI-Public',
		repo: 'circleci-cli',
		method: 'api-list',
		kind: 'prerelease',
		perPage: 100,
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.zip$/i,
	},
});

export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Shadoww23',
		repo: 'releaseguard',
		method: 'api-list',
		kind: 'prerelease',
		perPage: 100,
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.zip$/i,
	},
});

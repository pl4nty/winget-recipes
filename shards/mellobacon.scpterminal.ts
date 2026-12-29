export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mellobacon',
		repo: 'scp-terminal',
		method: 'api-list',
		kind: 'all',
		perPage: 100,
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.msi$/i,
	},
});

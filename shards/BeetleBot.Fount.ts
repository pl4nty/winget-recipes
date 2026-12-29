export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'BeetleBot',
		repo: 'FountCLI',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.msi$/i,
	},
});

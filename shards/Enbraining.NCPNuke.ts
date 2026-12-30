export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'enbraining',
		repo: 'ncp-nuke',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.msi$/i,
	},
});

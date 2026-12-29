export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'fstubner',
		repo: 'netscli',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.msi$/i,
	},
});

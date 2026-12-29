export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Matt-17',
		repo: 'Brieffenster',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.msi$/i,
	},
});

export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'airiclenz',
		repo: 'apogee',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.zip$/i,
	},
});

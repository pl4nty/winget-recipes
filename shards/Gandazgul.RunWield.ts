export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'gandazgul',
		repo: 'runwield',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.zip$/i,
	},
});

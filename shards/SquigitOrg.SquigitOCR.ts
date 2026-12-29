export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'squigit-org',
		repo: 'squigit',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.zip$/i,
	},
});

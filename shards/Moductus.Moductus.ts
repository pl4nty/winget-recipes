export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'moductus',
		repo: 'moductus',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.zip$/i,
	},
});

export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'huvubb',
		repo: 'WimManager',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.zip$/i,
	},
});

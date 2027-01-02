export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'xenia-canary',
		repo: 'xenia-canary-releases',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.zip$/i,
	},
});

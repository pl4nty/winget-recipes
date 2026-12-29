export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'daphnee-ovo',
		repo: 'dev-flow',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.zip$/i,
	},
});

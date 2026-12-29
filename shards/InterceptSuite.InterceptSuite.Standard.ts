export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'InterceptSuite',
		repo: 'InterceptSuite',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.exe$/i,
	},
});

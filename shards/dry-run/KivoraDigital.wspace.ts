export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'kivoradigital',
		repo: 'wspace',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.zip$/i,
	},
});

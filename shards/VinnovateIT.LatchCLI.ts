export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'vinnovateit',
		repo: 'latch',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.zip$/i,
	},
});

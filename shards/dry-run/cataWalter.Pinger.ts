export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'cataWalter',
		repo: 'pinger',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.zip$/i,
	},
});

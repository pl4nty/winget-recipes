export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'beaglesoftware',
		repo: 'betl',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.exe$/i,
	},
});

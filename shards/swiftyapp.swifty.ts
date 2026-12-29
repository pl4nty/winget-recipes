export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'swiftyapp',
		repo: 'swifty',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.exe$/i,
	},
});

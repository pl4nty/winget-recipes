export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Duclevn',
		repo: 'MDLite',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.exe$/i,
	},
});

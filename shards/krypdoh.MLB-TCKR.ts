export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'krypdoh',
		repo: 'MLB-TCKR',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.exe$/i,
	},
});

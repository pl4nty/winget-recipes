export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Coolbreeze88',
		repo: 'electrik',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.exe$/i,
	},
});

export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'seeyebe',
		repo: 'rq',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.exe$/i,
	},
});

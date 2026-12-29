export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'hamsterbase',
		repo: 'hamsterbase',
		method: 'api-list',
		tagRegex: /^v?(?=\d)/,
		perPage: 100,
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.exe$/i,
	},
});

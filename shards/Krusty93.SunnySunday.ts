export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Krusty93',
		repo: 'sunny-sunday',
		method: 'api-list',
		tagRegex: /^cli\/v/,
		perPage: 100,
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.exe$/i,
	},
});

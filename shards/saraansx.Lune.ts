export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'saraansx',
		repo: 'Lune',
		method: 'api-list',
		kind: 'all',
		perPage: 100,
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.exe$/i,
	},
});

export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'snikhil-10',
		repo: 'Vela',
		method: 'api-list',
		kind: 'all',
		perPage: 100,
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.exe$/i,
	},
});

export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'otdeck',
		repo: 'releases',
		method: 'api-list',
		kind: 'all',
		perPage: 100,
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.exe$/i,
	},
});

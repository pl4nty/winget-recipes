export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'base-14',
		repo: 'public-apps',
		method: 'api-list',
		kind: 'all',
		tagRegex: /^scout-v/,
		perPage: 100,
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.zip$/i,
	},
});

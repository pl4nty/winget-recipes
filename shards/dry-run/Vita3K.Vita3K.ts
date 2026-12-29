export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'product',
	},
	github: {
		owner: 'Vita3K',
		repo: 'Vita3K',
		method: 'api-list',
		kind: 'all',
		tagRegex: /^continuous$/,
		perPage: 100,
		assetRegex: /^windows-latest\.zip$/i,
	},
});

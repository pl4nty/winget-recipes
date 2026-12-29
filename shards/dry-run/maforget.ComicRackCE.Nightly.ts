export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'product',
	},
	github: {
		owner: 'maforget',
		repo: 'ComicRackCE',
		method: 'api-list',
		kind: 'all',
		tagRegex: /^nightly$/,
		perPage: 100,
		assetRegex: /^ComicRackCESetup_nightly\.exe$/i,
	},
});

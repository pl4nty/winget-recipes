export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'saraansx',
		repo: 'Lune',
		method: 'api-list',
		kind: 'all',
		tagRegex: /^v(?=\d+(?:[._]\d+)*$)/,
		assetRegex: /^Lune-Setup-\d+(?:[._]\d+)*\.exe$/i,
		perPage: 100,
	},
});

export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'saraansx',
		repo: 'Koe',
		method: 'api-list',
		kind: 'all',
		tagRegex: /^(?=\d+(?:[._]\d+)*$)/,
		assetRegex: /^Luniq-Setup-\d+(?:[._]\d+)*\.exe$/i,
		perPage: 100,
	},
});

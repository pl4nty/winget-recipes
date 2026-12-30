export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'aayushlbef',
		repo: 'Nepali-Date-Widget',
		method: 'api-sort',
		kind: 'all',
		tagRegex: /^v(?=\d+(?:[._]\d+)*$)/,
		assetRegex: /^NepaliDateWidget_Setup\.exe$/i,
		perPage: 100,
	},
});

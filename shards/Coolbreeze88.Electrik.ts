export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Coolbreeze88',
		repo: 'electrik',
		method: 'api-sort',
		kind: 'all',
		tagRegex: /^v(?=\d+(?:[._]\d+)*$)/,
		assetRegex: /^Electrik\.Setup\.\d+(?:[._]\d+)*\.exe$/i,
		perPage: 100,
	},
});

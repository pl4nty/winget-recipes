export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'donkrage',
		repo: 'regpack',
		method: 'api-sort',
		kind: 'all',
		tagRegex: /^(?=\d+(?:[._]\d+)*$)/,
		assetRegex: /^regpack-\d+(?:[._]\d+)*\.exe$/i,
		perPage: 100,
	},
});

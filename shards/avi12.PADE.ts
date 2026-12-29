export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'avi12',
		repo: 'pade',
		method: 'api-list',
		kind: 'all',
		tagRegex: /^v(?=\d+(?:[._]\d+)*$)/,
		assetRegex: /^PADE-\d+(?:[._]\d+)*\.exe$/i,
		perPage: 100,
	},
});

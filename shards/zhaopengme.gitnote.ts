export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'zhaopengme',
		repo: 'gitnote',
		method: 'api-list',
		kind: 'all',
		tagRegex: /^(?=\d+(?:[._]\d+)*$)/,
		assetRegex: /^GitNote_setup_\d+(?:[._]\d+)*\.exe$/i,
		perPage: 100,
	},
});

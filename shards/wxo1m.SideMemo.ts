export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'wxo1m',
		repo: 'SideMemo',
		method: 'api-list',
		kind: 'all',
		tagRegex: /^v(?=\d+(?:[._]\d+)*$)/,
		assetRegex: /^SideMemo-Setup\.exe$/i,
		perPage: 100,
	},
});

export default defineShard({
	strategy: 'github-release',
	version: ({ github }) => github.rawTag,
	github: {
		owner: 'CatBraaain',
		repo: 'winconfig',
		method: 'api-list',
		kind: 'all',
		tagRegex: /^v(?=\d+(?:[._]\d+)*$)/,
		assetRegex: /^winconfig\.exe$/i,
		perPage: 100,
	},
});

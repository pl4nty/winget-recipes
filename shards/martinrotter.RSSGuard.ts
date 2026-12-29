export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'martinrotter',
		repo: 'rssguard',
		method: 'api-list',
		kind: 'all',
		tagRegex: /^(?=\d+(?:[._]\d+)*$)/,
		assetRegex: /^rssguard-\d+(?:[._]\d+)*-ff032516b-win10\.exe$/i,
		perPage: 100,
	},
});

export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'martinrotter',
		repo: 'rssguard',
		method: 'api-sort',
		kind: 'all',
		tagRegex: /^(?=\d+(?:[._]\d+)*$)/,
		assetRegex: /^rssguard-\d+(?:[._]\d+)*-[\da-f]+-win10\.exe$/i,
		perPage: 100,
	},
});

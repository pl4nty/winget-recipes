export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'swiftyapp',
		repo: 'swifty',
		method: 'api-sort',
		kind: 'all',
		tagRegex: /^v(?=\d+(?:[._]\d+)*$)/,
		assetRegex: /^Swifty-Setup-\d+(?:[._]\d+)*\.exe$/i,
		perPage: 100,
	},
});

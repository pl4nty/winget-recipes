export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'kachakaran6',
		repo: 'beacon',
		method: 'api-list',
		kind: 'all',
		tagRegex: /^v(?=\d+(?:[._]\d+)*$)/,
		assetRegex: /^Beacon-Setup-\d+(?:[._]\d+)*\.exe$/i,
		perPage: 100,
	},
});

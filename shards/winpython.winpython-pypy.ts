export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'winpython',
		repo: 'winpython',
		method: 'api-list',
		kind: 'all',
		tagRegex: /^(?=\d+(?:[._]\d+)*final$)/,
		assetRegex: /^Winpython64-3\.12\.0\.1dotb5\.exe$/i,
		perPage: 100,
	},
});

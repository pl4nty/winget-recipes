export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'moductus',
		repo: 'moductus',
		method: 'api-list',
		kind: 'all',
		tagRegex: /^v(?=\d+(?:[._]\d+)*$)/,
		assetRegex: /^moductus-v\d+(?:[._]\d+)*-win-x64-framework\.zip$/i,
		perPage: 100,
	},
});

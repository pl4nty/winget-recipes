export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'vinnovateit',
		repo: 'latch',
		method: 'api-sort',
		kind: 'all',
		tagRegex: /^v(?=\d+(?:[._]\d+)*$)/,
		assetRegex: /^latch-cli-\d+(?:[._]\d+)*-windows-x64\.zip$/i,
		perPage: 100,
	},
});

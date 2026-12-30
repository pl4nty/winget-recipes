export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Hmbown',
		repo: 'CodeWhale',
		method: 'api-sort',
		kind: 'all',
		tagRegex: /^v(?=\d+(?:[._]\d+)*$)/,
		assetRegex: /^deepseek-tui-windows-x64\.exe$/i,
		perPage: 100,
	},
});

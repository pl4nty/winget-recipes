export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tetratelabs',
		repo: 'func-e',
		method: 'api-sort',
		kind: 'all',
		tagRegex: /^v(?=\d+(?:[._]\d+)*$)/,
		assetRegex: /^func-e_\d+(?:[._]\d+)*_windows_amd64\.msi$/i,
		perPage: 100,
	},
});

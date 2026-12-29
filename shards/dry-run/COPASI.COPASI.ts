export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'copasi',
		repo: 'COPASI',
		method: 'api-sort',
		tagRegex: /^v?(?=\d)/,
		perPage: 100,
		assetRegex: /^COPASI-\d+(?:[._]\d+)*-Windows\.exe$/i,
	},
});

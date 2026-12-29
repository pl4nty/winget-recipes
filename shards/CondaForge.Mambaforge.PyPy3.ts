export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'conda-forge',
		repo: 'miniforge',
		method: 'api-list',
		kind: 'all',
		tagRegex: /^(?=\d+(?:[._]\d+)*-\d+$)/,
		assetRegex: /^Mambaforge-pypy3-\d+(?:[._]\d+)*-\d+-Windows-x86_64\.exe$/i,
		perPage: 100,
	},
});

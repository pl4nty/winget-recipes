export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'huxingyi',
		repo: 'dust3d',
		method: 'api-list',
		kind: 'all',
		tagRegex: /^(?=\d+(?:[._]\d+)*-rc\.\d+$)/,
		assetRegex: /^dust3d-\d+(?:[._]\d+)*-rc\.\d+\.zip$/i,
		perPage: 100,
	},
});

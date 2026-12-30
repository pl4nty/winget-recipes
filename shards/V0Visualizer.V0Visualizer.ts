export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'V0-Visualizer',
		repo: 'desktop-releases',
		method: 'api-sort',
		kind: 'all',
		tagRegex: /^v(?=\d+(?:[._]\d+)*$)/,
		assetRegex: /^V0-Visualizer-Setup-\d+(?:[._]\d+)*\.exe$/i,
		perPage: 100,
	},
});

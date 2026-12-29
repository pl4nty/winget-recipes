export default defineShard({
	strategy: 'github-release',
	version: '{version}.0',
	github: {
		owner: 'obsproject',
		repo: 'obs-amd-encoder',
		method: 'api-list',
		kind: 'all',
		tagRegex: /^(?=\d+(?:[._]\d+)*$)/,
		assetRegex: /^obs-amd-encoder-\d+(?:[._]\d+)*\.0\.exe$/i,
		perPage: 100,
	},
});

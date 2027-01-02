export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'zcx960',
		repo: 'deepseek-desktop',
		method: 'api-sort',
		kind: 'all',
		tagRegex: /^v(?=\d+(?:[._]\d+)*$)/,
		assetRegex: /^DeepSeek\.Desktop\.Setup\.\d+(?:[._]\d+)*\.exe$/i,
		perPage: 100,
	},
});

export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'zcx960',
		repo: 'deepseek-desktop',
		method: 'api-latest',
		assetRegex: /^DeepSeek\.Desktop\.Setup\.\d+(?:[._]\d+)*\.exe$/i,
	},
});

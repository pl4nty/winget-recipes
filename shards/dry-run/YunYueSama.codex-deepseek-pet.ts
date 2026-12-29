export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'YunYueSama',
		repo: 'codex-deepseek-pet',
		method: 'api-list',
		kind: 'all',
		tagRegex: /^v(?=\d+(?:[._]\d+)*-preview\.\d+$)/,
		assetRegex: /^codex-deepseek-pet-Setup-\d+(?:[._]\d+)*-preview\.\d+-x64\.exe$/i,
		perPage: 100,
	},
});

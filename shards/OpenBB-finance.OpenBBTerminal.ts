export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'OpenBB-finance',
		repo: 'OpenBBTerminal',
		method: 'api-list',
		tagRegex: /^v?(?=\d)/,
		perPage: 100,
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.exe$/i,
	},
});

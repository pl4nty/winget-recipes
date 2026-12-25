export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'stoplightio',
		repo: 'prism',
		method: 'api-sort',
		assetRegex: /^prism-cli-win\.exe$/i,
	},
});

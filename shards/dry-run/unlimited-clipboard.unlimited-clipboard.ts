export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'product',
	},
	github: {
		owner: 'unlimited-clipboard',
		repo: 'unlimited-clipboard',
		method: 'api-latest',
		assetRegex: /^unlimited-clipboard\.exe$/i,
	},
});

export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'dimitar-radenkov',
		repo: 'SnippingTool',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.exe$/i,
	},
});

export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'product',
	},
	github: {
		owner: 'akasula09',
		repo: 'CodeSlimmer',
		method: 'api-latest',
		assetRegex: /^codeslimmer\.exe$/i,
	},
});

export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'product',
	},
	github: {
		owner: 'BobdaProgrammer',
		repo: 'slik',
		method: 'api-latest',
		assetRegex: /^slik\.zip$/i,
	},
});

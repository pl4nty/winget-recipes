export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'product',
	},
	github: {
		owner: 'bonnie-boni',
		repo: 'CLI_stream',
		method: 'api-latest',
		assetRegex: /^stream\.exe$/i,
	},
});

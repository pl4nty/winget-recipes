export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'product',
	},
	github: {
		owner: 'QuantumNovice',
		repo: 'win-xkill',
		method: 'api-latest',
		assetRegex: /^xkill\.exe$/i,
	},
});

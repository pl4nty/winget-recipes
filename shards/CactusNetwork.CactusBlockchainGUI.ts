export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Cactus-Network',
		repo: 'cactus-blockchain',
		method: 'api-latest',
		assetRegex: /Setup.*\.exe$/i,
	},
});

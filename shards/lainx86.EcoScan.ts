export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'lainx86',
		repo: 'EcoScan',
		method: 'api-latest',
		assetRegex: /^EcoScan-Windows\.zip$/,
	},
});

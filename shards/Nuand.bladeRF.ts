export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'product',
	},
	github: {
		owner: 'Nuand',
		repo: 'bladeRF',
		method: 'api-latest',
		assetRegex: /^bladeRF-win-installer-[\d.]+\.exe$/i,
	},
});

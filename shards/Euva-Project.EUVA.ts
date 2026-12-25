export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'product',
	},
	github: {
		owner: 'Euva-Project',
		repo: 'EUVA',
		method: 'api-latest',
		assetRegex: /^(?:EUVA_\d+\.\d+_Installer\.exe)$/i,
	},
});

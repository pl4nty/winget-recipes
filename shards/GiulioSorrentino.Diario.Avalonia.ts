export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'display',
	},
	github: {
		owner: 'GiulianoSpaghetti',
		repo: 'Diario.Material',
		method: 'api-latest',
		assetRegex: /^(?:Diario\-\d+\.\d+\.\d+\.\d+\-material\-amd64\.msi)$/i,
	},
});

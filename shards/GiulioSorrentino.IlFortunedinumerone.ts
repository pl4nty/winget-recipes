export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'display',
	},
	github: {
		owner: 'GiulianoSpaghetti',
		repo: 'ilfortunedinumeronematerial',
		method: 'api-latest',
		assetRegex: /^(?:ilfortunedinumerone\-\d+\.\d+\.\d+\.\d+\-material\-amd64\.msi)$/i,
	},
});

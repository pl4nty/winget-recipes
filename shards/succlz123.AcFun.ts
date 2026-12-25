export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'succlz123',
		repo: 'AcFun-Client-Multiplatform',
		method: 'api-sort',
		assetRegex: /\.msi$/i,
		perPage: 100,
	},
});

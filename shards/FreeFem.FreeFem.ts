export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'FreeFem',
		repo: 'FreeFem-sources',
		method: 'api-latest',
		assetRegex: /win64\.exe$/i,
	},
});

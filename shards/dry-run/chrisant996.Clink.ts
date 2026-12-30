export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'chrisant996',
		repo: 'clink',
		method: 'api-latest',
		assetRegex: /^clink\.\d+(?:\.\d+)+\.[\da-f]+_setup\.exe$/i,
	},
});

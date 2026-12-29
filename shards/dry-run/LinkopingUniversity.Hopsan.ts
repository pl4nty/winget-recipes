export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'product',
	},
	github: {
		owner: 'Hopsan',
		repo: 'hopsan',
		method: 'api-latest',
		assetRegex: /^Hopsan-[\d.]+-win64-installer\.exe$/i,
	},
});

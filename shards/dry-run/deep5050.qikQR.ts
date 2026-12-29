export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'product',
	},
	github: {
		owner: 'deep5050',
		repo: 'qikQR',
		method: 'api-latest',
		assetRegex: /^qikqr-[\d.]+\.exe$/i,
	},
});

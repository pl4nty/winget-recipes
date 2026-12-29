export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'product',
	},
	github: {
		owner: 'wixtoolset',
		repo: 'wix3',
		method: 'api-latest',
		assetRegex: /^wix\d+\.exe$/i,
	},
});

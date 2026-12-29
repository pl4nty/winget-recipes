export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'product',
	},
	github: {
		owner: 'Lupeydev',
		repo: 'cge-ripper',
		method: 'api-latest',
		assetRegex: /^directmap\.exe$/i,
	},
});

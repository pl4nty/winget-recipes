export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'product',
	},
	github: {
		owner: 'kdevoraSCHOOL42',
		repo: 'release-only',
		method: 'api-latest',
		assetRegex: /^PumpSelector_Setup_[\d.]+-\d+\.exe$/i,
	},
});

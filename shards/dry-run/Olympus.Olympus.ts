export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'product',
	},
	github: {
		owner: 'EverestAPI',
		repo: 'Olympus',
		method: 'api-latest',
		assetRegex: /^Olympus\.exe$/i,
	},
});

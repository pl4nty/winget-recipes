export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'KraXen72',
		repo: 'crankshaft',
		method: 'api-sort',
		assetRegex: /^(?:crankshaft\-setup\-win\-x64\.exe)$/i,
	},
});

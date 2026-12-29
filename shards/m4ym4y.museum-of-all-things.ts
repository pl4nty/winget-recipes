export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'product',
	},
	github: {
		owner: 'm4ym4y',
		repo: 'museum-of-all-things',
		method: 'api-latest',
		assetRegex: /^MuseumOfAllThings\.exe$/i,
	},
});

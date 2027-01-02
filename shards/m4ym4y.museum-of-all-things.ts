export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'm4ym4y',
		repo: 'museum-of-all-things',
		method: 'api-latest',
		assetRegex: /^MuseumOfAllThings\.exe$/i,
	},
});

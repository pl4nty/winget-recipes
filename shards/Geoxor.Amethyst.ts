export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Geoxor',
		repo: 'Amethyst',
		method: 'api-sort',
		assetRegex: /^(?:Amethyst\-Setup\-\d+\.\d+\.\d+\.exe)$/i,
	},
});

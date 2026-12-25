export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'otfried',
		repo: 'ipe',
		method: 'api-sort',
		assetRegex: /^ipe-\d+(?:\.\d+)+-win64\.zip$/i,
	},
});

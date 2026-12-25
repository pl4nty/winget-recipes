export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mthom',
		repo: 'scryer-prolog',
		method: 'api-sort',
		assetRegex: /windows.*\.zip$/i,
	},
});

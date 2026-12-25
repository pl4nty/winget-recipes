export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'zz85',
		repo: 'space-radar',
		method: 'api-sort',
		assetRegex: /-win-x64\.zip$/i,
	},
});

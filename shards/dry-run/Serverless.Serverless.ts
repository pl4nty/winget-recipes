export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'serverless',
		repo: 'serverless',
		method: 'api-sort',
		perPage: 100,
		assetRegex: /-win-x64\.exe$/i,
	},
});

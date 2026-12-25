export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'MCreator',
		repo: 'MCreator',
		method: 'api-latest',
		assetRegex: /^MCreator\.\d+\.\d+\.Windows\.64bit\.exe$/i,
	},
});

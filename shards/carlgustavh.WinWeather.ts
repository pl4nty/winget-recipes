export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'carlgustavh',
		repo: 'WinWeather',
		method: 'api-latest',
		assetRegex: /^WinWeather\.\d+\.\d+\.\d+\.zip$/i,
	},
	versionRemove: '.0.0',
});

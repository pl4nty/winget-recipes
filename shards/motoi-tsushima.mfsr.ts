export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'motoi-tsushima',
		repo: 'mfsr',
		method: 'api-latest',
		assetRegex: /^mfsr-win-x64-v[\d.]+\.zip$/i,
	},
});

export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'product',
	},
	github: {
		owner: 'microsoft',
		repo: 'xbox-live-developer-tools',
		method: 'api-latest',
		assetRegex: /^XboxLiveTools-[\d-]+\.zip$/i,
	},
});

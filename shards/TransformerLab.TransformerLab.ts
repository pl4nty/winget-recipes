export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'transformerlab',
		repo: 'transformerlab-app',
		method: 'api-sort',
		perPage: 100,
		assetRegex: /-Setup-[\d.]+\.exe$/i,
	},
});

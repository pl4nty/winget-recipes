export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'wordmark',
		repo: 'wordmark',
		assetRegex: /^WordMark3-Setup-[\w.+-]+\.exe$/i,
		method: 'api-sort',
		perPage: 100,
	},
});

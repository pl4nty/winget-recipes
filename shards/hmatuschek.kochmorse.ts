export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'hmatuschek',
		repo: 'kochmorse',
		method: 'api-sort',
		assetRegex: /^kochmorse-\d+(?:\.\d+)+-setup\.exe$/i,
	},
});

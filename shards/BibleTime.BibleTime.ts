export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'bibletime',
		repo: 'bibletime',
		method: 'api-sort',
		assetRegex: /win64\.exe$/i,
	},
});

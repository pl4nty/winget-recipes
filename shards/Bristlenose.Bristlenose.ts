export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'cassiocassio',
		repo: 'bristlenose',
		assetRegex: /^bristlenose-[\w.+-]+-setup-x64\.exe$/i,
		method: 'api-sort',
		perPage: 100,
	},
});

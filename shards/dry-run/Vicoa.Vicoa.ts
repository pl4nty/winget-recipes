export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'vicoa-ai',
		repo: 'vicoa',
		method: 'api-sort',
		tagRegex: /^v(?=\d)/,
		assetRegex: /^Vicoa-Setup-.*\.exe$/i,
		perPage: 100,
	},
});

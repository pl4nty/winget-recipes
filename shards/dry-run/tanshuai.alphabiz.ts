export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tanshuai',
		repo: 'alphabiz',
		method: 'api-sort',
		perPage: 100,
		tagRegex: /^v?(?=\d)/,
		assetRegex: /^alphabiz-[\w.+-]+\.msi$/i,
	},
});

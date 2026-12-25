export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'NBISweden',
		repo: 'MrBayes',
		method: 'api-sort',
		perPage: 100,
		tagRegex: /^v?(?=\d)/,
		assetRegex: /^MrBayes-[\w.+-]+-WIN\.zip$/i,
	},
});

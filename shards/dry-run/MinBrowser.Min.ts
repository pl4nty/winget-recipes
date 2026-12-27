export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'minbrowser',
		repo: 'min',
		method: 'api-sort',
		perPage: 100,
		tagRegex: /^v?(?=\d)/,
		assetRegex: /^min-[\w.+-]+-ia32-setup\.exe$/i,
	},
});

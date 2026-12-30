export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Litenova-Solutions',
		repo: 'Fuse',
		method: 'api-sort',
		perPage: 100,
		tagRegex: /^v?(?=\d)/,
		assetRegex: /^(?:fuse-[\w.+-]+-setup\.exe|fuse-[\w.+-]+-win-x64\.zip)$/i,
	},
});

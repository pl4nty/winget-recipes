export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'fstl-app',
		repo: 'fstl',
		assetRegex: /^fstl-[\w.+-]+-win64\.exe$/i,
		method: 'api-sort',
		perPage: 100,
	},
});

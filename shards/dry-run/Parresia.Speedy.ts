export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'elguala9',
		repo: 'Speedy',
		method: 'api-sort',
		perPage: 100,
		tagRegex: /^v?(?=\d)/,
		assetRegex: /^speedy-setup-[\w.+-]+\.exe$/i,
	},
});

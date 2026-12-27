export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'T-Troll',
		repo: 'alien-tools',
		method: 'api-sort',
		perPage: 100,
		tagRegex: /^v?(?=\d)/,
		assetRegex: /^alienfx-tools\.msi$/i,
	},
});

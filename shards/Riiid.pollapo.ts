export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'pbkit',
		repo: 'pbkit',
		assetRegex: /^pollapo-windows-installer\.msi$/i,
		method: 'api-sort',
		perPage: 100,
	},
});

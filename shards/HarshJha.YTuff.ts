export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'life2harsh',
		repo: 'ytuff',
		method: 'api-sort',
		assetRegex: /^(?:ytuff\-windows\-x64\.msi)$/i,
	},
});

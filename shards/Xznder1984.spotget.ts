export default defineShard({
	strategy: 'github-release',
	version: { source: 'product' },
	github: {
		owner: 'Xznder1984',
		repo: 'SpotGet',
		method: 'api-list',
		tagRegex: /^versions/,
		assetRegex: /^spotget\.exe$/,
	},
});

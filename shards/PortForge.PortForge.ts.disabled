export default defineShard({
	strategy: 'github-release',
	version: { source: 'product' },
	github: {
		owner: 'portforge',
		repo: 'portforge-app',
		method: 'api-list',
		kind: 'all',
		assetRegex: /^portforge\.exe$/,
	},
});

export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'product',
	},
	github: {
		owner: 'Hibbiki',
		repo: 'chromium-win64',
		method: 'api-list',
		kind: 'all',
		perPage: 100,
		assetRegex: /^mini_installer\.exe$/i,
	},
});

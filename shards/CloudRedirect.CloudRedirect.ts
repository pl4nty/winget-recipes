export default defineShard({
	strategy: 'github-release',
	version: { source: 'product' },
	github: {
		owner: 'Selectively11',
		repo: 'CloudRedirect',
		method: 'api-latest',
		assetRegex: /^CloudRedirect\.exe$/,
	},
});

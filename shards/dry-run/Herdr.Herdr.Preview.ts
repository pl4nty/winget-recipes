export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'product',
	},
	github: {
		owner: 'herdrdev',
		repo: 'herdr',
		method: 'api-list',
		kind: 'all',
		tagRegex: /^preview-/,
		perPage: 100,
		assetRegex: /^herdr-windows-x86_64\.zip$/i,
	},
});

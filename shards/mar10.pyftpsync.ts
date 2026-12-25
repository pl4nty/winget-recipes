export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mar10',
		repo: 'pyftpsync',
		method: 'api-latest',
		assetRegex: /^pyftpsync-[\d.]+-win64\.msi$/i,
	},
	version: {
		source: 'display',
	},
});

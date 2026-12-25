export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'uxmal',
		repo: 'reko',
		method: 'api-list',
		tagRegex: /^v?ersion-/,
		assetRegex: /^Reko-[\d.]+-x(64|86)-[0-9a-f]+\.msi$/i,
	},
	version: '{version}.0',
});

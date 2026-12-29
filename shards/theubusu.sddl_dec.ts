export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'product',
	},
	github: {
		owner: 'theubusu',
		repo: 'sddl_dec',
		method: 'api-latest',
		assetRegex: /^windows_\d+\.zip$/i,
	},
});

export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'product',
	},
	github: {
		owner: 'google',
		repo: 'magika',
		method: 'api-list',
		tagRegex: /^cli\/v/,
		perPage: 100,
		assetRegex: /^magika-cli-x86_64-pc-windows-msvc\.zip$/i,
	},
});

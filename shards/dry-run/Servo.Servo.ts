export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'product',
	},
	github: {
		owner: 'servo',
		repo: 'servo',
		method: 'api-latest',
		assetRegex: /^servo-x86_64-windows-msvc\.exe$/i,
	},
});

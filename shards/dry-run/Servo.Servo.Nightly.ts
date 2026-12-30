export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'product',
	},
	github: {
		owner: 'servo',
		repo: 'servo-nightly-builds',
		method: 'api-list',
		kind: 'all',
		perPage: 100,
		assetRegex: /^servo-x86_64-windows-msvc\.exe$/i,
	},
});

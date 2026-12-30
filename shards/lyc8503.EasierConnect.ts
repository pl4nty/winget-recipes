export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'lyc8503',
		repo: 'EasierConnect',
		method: 'api-list',
		kind: 'all',
		assetRegex: /^EasierConnect-windows-(?:386|amd64|arm64|arm7)\.zip$/,
	},
	version: '{github.rawTag}-stable',
});

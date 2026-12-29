export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'product',
	},
	github: {
		owner: 'lyc8503',
		repo: 'EasierConnect',
		method: 'api-latest',
		assetRegex:
			/^(?:EasierConnect-windows-\d+\.zip|EasierConnect-windows-amd64\.zip|EasierConnect-windows-arm64\.zip|EasierConnect-windows-arm\d+\.zip)$/i,
	},
});

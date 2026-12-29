export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'product',
	},
	github: {
		owner: 'desktop-plus',
		repo: 'desktop-plus',
		method: 'api-latest',
		assetRegex:
			/^(?:DesktopPlus-v[\d.]+-windows-arm64\.exe|DesktopPlus-v[\d.]+-windows-x64\.exe)$/i,
	},
});

export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'product',
	},
	github: {
		owner: 'xmake-io',
		repo: 'xmake',
		method: 'api-latest',
		assetRegex:
			/^(?:xmake-bundle-v[\d.]+\.arm64\.exe|xmake-bundle-v[\d.]+\.win32\.exe|xmake-bundle-v[\d.]+\.win64\.exe|xmake-v[\d.]+\.arm64\.exe|xmake-v[\d.]+\.win32\.exe|xmake-v[\d.]+\.win64\.exe)$/i,
	},
});

export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'product',
	},
	github: {
		owner: 'KaringX',
		repo: 'karing',
		method: 'api-latest',
		assetRegex: /^karing_[\d.]+_windows_x64\.exe$/i,
	},
});

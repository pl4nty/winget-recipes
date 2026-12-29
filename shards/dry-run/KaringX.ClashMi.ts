export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'product',
	},
	github: {
		owner: 'KaringX',
		repo: 'clashmi',
		method: 'api-latest',
		assetRegex: /^clashmi_[\d.]+_windows_x64\.exe$/i,
	},
});

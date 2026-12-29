export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'product',
	},
	github: {
		owner: 'Azure',
		repo: 'aks-desktop',
		method: 'api-latest',
		assetRegex: /^aks-desktop-[\d.]+-win-x64\.exe$/i,
	},
});

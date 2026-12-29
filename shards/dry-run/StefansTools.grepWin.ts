export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'display',
	},
	github: {
		owner: 'stefankueng',
		repo: 'grepWin',
		method: 'api-latest',
		assetRegex: /^(?:grepWin-[\d.]+-x64\.msi|grepWin-[\d.]+\.msi)$/i,
	},
});

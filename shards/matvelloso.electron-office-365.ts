export default defineShard({
	strategy: 'github-release',
	version: { source: 'display' },
	github: {
		owner: 'matvelloso',
		repo: 'electron-office',
		method: 'api-latest',
		assetRegex: /^Office\.365\.on\.Electron\.[\d.]+\.msi$/,
	},
});

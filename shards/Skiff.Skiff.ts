export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'display',
	},
	github: {
		owner: 'skiff-org',
		repo: 'skiff-windows-app',
		method: 'api-latest',
		assetRegex: /^Skiff\.Installer\.msi$/i,
	},
});

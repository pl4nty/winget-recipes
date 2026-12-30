export default defineShard({
	strategy: 'github-release',
	version: { source: 'display' },
	github: {
		owner: 'NuggiDev',
		repo: 'NRoot',
		method: 'api-list',
		tagRegex: /^NRoot_/,
		assetRegex: /^NRootWindowsInstallerx64\.msi$/,
	},
});

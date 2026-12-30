export default defineShard({
	strategy: 'github-release',
	version: { source: 'product' },
	github: {
		owner: 'Ombrelin',
		repo: 'pandoc-gui',
		method: 'api-latest',
		assetRegex: /^pandoc-gui-setup\.exe$/,
	},
});

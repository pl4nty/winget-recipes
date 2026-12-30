export default defineShard({
	strategy: 'github-release',
	version: { source: 'product' },
	github: {
		owner: 'P1NK0',
		repo: 'GoType',
		method: 'api-latest',
		assetRegex: /^GoType-windows-amd64\.exe$/,
	},
});

export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'product',
	},
	github: {
		owner: 'TensoRaws',
		repo: 'Final2x',
		method: 'api-latest',
		assetRegex: /^(?:Final2x-windows-arm64-setup\.exe|Final2x-windows-x64-setup\.exe)$/i,
	},
});

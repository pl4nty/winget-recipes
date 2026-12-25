export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ktgw0316',
		repo: 'LightZone',
		method: 'api-latest',
		assetRegex: /^LightZone-.*-windows-[^.]+\.msi$/i,
	},
});

export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'hrt0x',
		repo: 'nudgemug',
		method: 'api-latest',
		assetRegex: /^nudgemug-tray-windows-amd64\.exe$/,
	},
});

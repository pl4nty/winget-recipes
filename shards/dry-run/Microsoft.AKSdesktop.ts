export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'product',
	},
	github: {
		owner: 'Azure',
		repo: 'aks-desktop',
	},
	urls: [
		'https://github.com/Azure/aks-desktop/releases/download/{github.rawTag}/aks-desktop-{version}-win-x64.exe',
	],
});

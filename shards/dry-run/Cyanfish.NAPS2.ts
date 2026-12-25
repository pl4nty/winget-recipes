export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'cyanfish',
		repo: 'naps2',
	},
	urls: [
		'https://github.com/cyanfish/naps2/releases/download/v{version}/naps2-{version}-win-x64.exe',
		'https://github.com/cyanfish/naps2/releases/download/v{version}/naps2-{version}-win-arm64.exe',
		'https://github.com/cyanfish/naps2/releases/download/v{version}/naps2-{version}-win-x64.msi',
		'https://github.com/cyanfish/naps2/releases/download/v{version}/naps2-{version}-win-x64.msix',
	],
});

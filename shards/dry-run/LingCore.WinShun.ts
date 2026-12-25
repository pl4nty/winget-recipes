export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'LingCore',
		repo: 'WinShun',
	},
	urls: [
		'https://github.com/LingCore/WinShun/releases/download/v{version}/WinShun-{version}-x64-offline-setup.exe',
	],
});

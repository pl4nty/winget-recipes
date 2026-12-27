export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'univrsal',
		repo: 'tuna',
	},
	urls: [
		'https://github.com/univrsal/tuna/releases/download/{github.rawTag}/tuna-{version}-windows-x64-Installer.exe',
	],
});

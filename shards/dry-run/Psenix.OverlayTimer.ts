export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Psenix',
		repo: 'OverlayTimer',
	},
	urls: [
		'https://github.com/Psenix/OverlayTimer/releases/download/{github.rawTag}/OverlayTimer-Installer.exe',
	],
});

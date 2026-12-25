export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Chit132',
		repo: 'abyss-overlay',
	},
	urls: [
		'https://github.com/Chit132/abyss-overlay/releases/download/{github.rawTag}/Abyss-Overlay-Setup-v{version}-ia32.exe',
		'https://github.com/Chit132/abyss-overlay/releases/download/{github.rawTag}/Abyss-Overlay-Setup-v{version}-x64.exe',
	],
});

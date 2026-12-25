export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'fpinero',
		repo: 'mouse-desktop',
	},
	urls: [
		'https://github.com/fpinero/mouse-desktop/releases/download/{github.rawTag}/mouse-desktop-arm64.exe',
		'https://github.com/fpinero/mouse-desktop/releases/download/{github.rawTag}/mouse-desktop-x64.exe',
	],
});

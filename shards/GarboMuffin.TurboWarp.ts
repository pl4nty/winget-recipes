export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'TurboWarp',
		repo: 'desktop',
	},
	urls: [
		'https://github.com/TurboWarp/desktop/releases/download/v{version}/TurboWarp-Setup-{version}-ia32.exe',
		'https://github.com/TurboWarp/desktop/releases/download/v{version}/TurboWarp-Setup-{version}-x64.exe',
		'https://github.com/TurboWarp/desktop/releases/download/v{version}/TurboWarp-Setup-{version}-arm64.exe',
	],
});

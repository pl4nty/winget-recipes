export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'traycerai',
		repo: 'traycer',
		tagRegex: /^desktop-v/,
	},
	urls: [
		'https://github.com/traycerai/traycer/releases/download/{github.rawTag}/traycer-desktop-windows-x64.exe',
		'https://github.com/traycerai/traycer/releases/download/{github.rawTag}/traycer-desktop-windows-x64.msi',
	],
});

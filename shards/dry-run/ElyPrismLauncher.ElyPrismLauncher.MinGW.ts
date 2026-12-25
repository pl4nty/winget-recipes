export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ElyPrismLauncher',
		repo: 'Launcher',
	},
	urls: [
		'https://github.com/ElyPrismLauncher/Launcher/releases/download/{version}/PineconeMC-Windows-MinGW-arm64-Portable-{version}.zip',
		'https://github.com/ElyPrismLauncher/Launcher/releases/download/{version}/PineconeMC-Windows-MinGW-w64-Portable-{version}.zip',
		'https://github.com/ElyPrismLauncher/Launcher/releases/download/{version}/PineconeMC-Windows-MinGW-w64-Setup-{version}.exe',
		'https://github.com/ElyPrismLauncher/Launcher/releases/download/{version}/PineconeMC-Windows-MinGW-arm64-Setup-{version}.exe',
	],
});

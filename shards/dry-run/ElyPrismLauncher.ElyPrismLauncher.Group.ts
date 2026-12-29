function elyPrismLauncher(toolchain: string, suffix: string) {
	return defineShard({
		strategy: 'github-release',
		github: {
			owner: 'ElyPrismLauncher',
			repo: 'Launcher',
		},
		urls: [
			`https://github.com/ElyPrismLauncher/Launcher/releases/download/{version}/PineconeMC-Windows-${toolchain}-arm64-Portable-{version}.zip`,
			`https://github.com/ElyPrismLauncher/Launcher/releases/download/{version}/PineconeMC-Windows-${suffix}-Portable-{version}.zip`,
			`https://github.com/ElyPrismLauncher/Launcher/releases/download/{version}/PineconeMC-Windows-${suffix}-Setup-{version}.exe`,
			`https://github.com/ElyPrismLauncher/Launcher/releases/download/{version}/PineconeMC-Windows-${toolchain}-arm64-Setup-{version}.exe`,
		],
	});
}

export default {
	'ElyPrismLauncher.ElyPrismLauncher.MinGW': elyPrismLauncher('MinGW', 'MinGW-w64'),
	'ElyPrismLauncher.ElyPrismLauncher.MSVC': elyPrismLauncher('MSVC', 'MSVC'),
};

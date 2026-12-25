export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'SpectrumQT',
		repo: 'XXMI-Launcher',
	},
	urls: [
		'https://github.com/SpectrumQT/XXMI-Launcher/releases/download/v{version}/XXMI-Launcher-Installer-Online-v{version}.msi',
	],
});

export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'dscalzi',
		repo: 'HeliosLauncher',
	},
	urls: [
		'https://github.com/dscalzi/HeliosLauncher/releases/download/{github.rawTag}/Helios-Launcher-setup-{version}.exe',
	],
});

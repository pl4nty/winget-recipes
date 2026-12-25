export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Tritium-Launcher',
		repo: 'Launcher',
	},
	urls: [
		'https://github.com/Tritium-Launcher/Launcher/releases/download/v{version}/tritium-windows-x64.msi',
	],
});

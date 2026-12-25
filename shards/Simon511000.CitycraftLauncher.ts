export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'simon511000',
		repo: 'CitycraftLauncher',
	},
	urls: [
		'https://github.com/simon511000/CitycraftLauncher/releases/download/{github.rawTag}/Citycraft-Launcher.exe',
	],
});

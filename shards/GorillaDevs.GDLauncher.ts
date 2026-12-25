export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'gorilla-devs',
		repo: 'GDLauncher',
	},
	urls: [
		'https://github.com/gorilla-devs/GDLauncher/releases/download/{github.rawTag}/GDLauncher-win-setup.exe',
	],
});

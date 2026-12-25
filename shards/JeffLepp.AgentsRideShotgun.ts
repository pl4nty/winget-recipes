export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'JeffLepp',
		repo: 'AgentsRideShotgun',
	},
	urls: [
		'https://github.com/JeffLepp/AgentsRideShotgun/releases/download/{github.rawTag}/ARS-Setup.exe',
	],
});

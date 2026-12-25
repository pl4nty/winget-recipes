export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'BloretCrew',
		repo: 'Bloret-Launcher',
	},
	urls: [
		'https://github.com/BloretCrew/Bloret-Launcher/releases/download/{version}/Bloret-Launcher-Setup.exe',
	],
});

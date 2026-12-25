export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'BoostIO',
		repo: 'BoostNote-App',
	},
	urls: [
		'https://github.com/BoostIO/BoostNote-App/releases/download/{github.rawTag}/boost-note-win.exe',
	],
});

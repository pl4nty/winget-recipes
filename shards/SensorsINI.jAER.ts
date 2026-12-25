export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'SensorsINI',
		repo: 'jaer',
	},
	urls: [
		'https://github.com/SensorsINI/jaer/releases/download/{github.rawTag}/jAER_windows-x64_{version|.|_}.exe',
	],
});

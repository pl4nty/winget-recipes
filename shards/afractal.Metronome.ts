export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'afractal',
		repo: 'metronome-app',
	},
	urls: [
		'https://github.com/afractal/metronome-app/releases/download/{github.rawTag}/Metronome-v{version}.exe',
	],
});

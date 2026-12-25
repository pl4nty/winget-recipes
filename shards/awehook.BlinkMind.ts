export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'awehook',
		repo: 'blink-mind-desktop',
	},
	urls: [
		'https://github.com/awehook/blink-mind-desktop/releases/download/{github.rawTag}/BlinkMind-{version}.exe',
	],
});

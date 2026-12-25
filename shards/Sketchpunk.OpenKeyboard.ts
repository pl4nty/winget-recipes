export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sketchpunk',
		repo: 'openkeyboard',
	},
	urls: [
		'https://github.com/sketchpunk/openkeyboard/releases/download/{github.rawTag}/OpenKeyboard_v{version|.|_}.zip',
	],
});

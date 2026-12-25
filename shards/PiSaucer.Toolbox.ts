export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'PiSaucer',
		repo: 'toolbox',
	},
	urls: [
		'https://github.com/PiSaucer/toolbox/releases/download/{github.rawTag}/toolbox-windows-x64.exe',
	],
});

export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'file',
	},
	github: {
		owner: 'ahg101',
		repo: 'amr-log-rotation',
	},
	urls: [
		'https://github.com/ahg101/amr-log-rotation/releases/download/{github.rawTag}/amr-log-rotation.exe',
	],
});

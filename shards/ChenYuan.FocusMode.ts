export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'chenyuan99',
		repo: 'FocusMode',
	},
	urls: [
		'https://github.com/chenyuan99/FocusMode/releases/download/{github.rawTag}/focusmode-windows-amd64.zip',
	],
});

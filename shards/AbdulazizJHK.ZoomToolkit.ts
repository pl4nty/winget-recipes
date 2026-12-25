export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'AbdulazizJHK',
		repo: 'zoom-toolkit',
	},
	urls: [
		'https://github.com/AbdulazizJHK/zoom-toolkit/releases/download/{github.rawTag}/Zoom.Toolkit.exe',
	],
});

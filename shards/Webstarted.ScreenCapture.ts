export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'webstarted',
		repo: 'webstarted-screen-capture-builds',
	},
	urls: [
		'https://github.com/webstarted/webstarted-screen-capture-builds/releases/download/{github.rawTag}/WebstartedScreenCapture-windows-setup.exe',
	],
});

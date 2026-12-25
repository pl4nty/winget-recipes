export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'BililiveRecorder',
		repo: 'BililiveRecorder',
	},
	urls: [
		'https://github.com/BililiveRecorder/BililiveRecorder/releases/download/{github.rawTag}/BililiveRecorder-WPF-Portable.zip',
	],
});

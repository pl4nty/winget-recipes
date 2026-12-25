export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'akon47',
		repo: 'ScreenRecorder',
	},
	urls: [
		'https://github.com/akon47/ScreenRecorder/releases/download/{version}/ScreenRecorder_Setup_v{version}.exe',
	],
});

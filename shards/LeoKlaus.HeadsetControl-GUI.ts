export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'HeadsetControl-GUI',
		repo: 'HeadsetControl-GUI',
	},
	urls: [
		'https://github.com/HeadsetControl-GUI/HeadsetControl-GUI/releases/download/{github.rawTag}/HeadsetControl-GUI_windows_x64.zip',
	],
});

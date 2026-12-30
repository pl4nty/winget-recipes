export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'khanhkit',
		repo: 'pxgo',
	},
	urls: [
		'https://github.com/khanhkit/pxgo/releases/download/{github.rawTag}/pxgo_windows_amd64.zip',
		'https://github.com/khanhkit/pxgo/releases/download/{github.rawTag}/pxgo_windows_arm64.zip',
	],
});

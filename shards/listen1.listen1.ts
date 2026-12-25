export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'listen1',
		repo: 'listen1_desktop',
	},
	urls: [
		'https://github.com/listen1/listen1_desktop/releases/download/{github.rawTag}/listen1_{version}_win_ia32.exe',
		'https://github.com/listen1/listen1_desktop/releases/download/{github.rawTag}/listen1_{version}_win_x64.exe',
		'https://github.com/listen1/listen1_desktop/releases/download/{github.rawTag}/listen1_{version}_win_arm64.exe',
	],
});

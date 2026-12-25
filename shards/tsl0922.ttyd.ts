export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tsl0922',
		repo: 'ttyd',
	},
	urls: ['https://github.com/tsl0922/ttyd/releases/download/{github.rawTag}/ttyd.win32.exe'],
});

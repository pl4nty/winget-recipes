export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'LesFerch',
		repo: 'WinSetView',
	},
	urls: ['https://github.com/LesFerch/WinSetView/releases/download/{version}/WinSetView-Setup.exe'],
});

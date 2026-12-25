export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'winsw',
		repo: 'winsw',
	},
	version: '{version}.0',
	urls: ['https://github.com/winsw/winsw/releases/download/{github.rawTag}/WinSW-x64.exe'],
});

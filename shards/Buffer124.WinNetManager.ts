export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Buffer124',
		repo: 'WinNetManager',
	},
	urls: [
		'https://github.com/Buffer124/WinNetManager/releases/download/{github.rawTag}/WinNetManager.exe',
	],
});

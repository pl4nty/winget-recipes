export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'gregorkrebs',
		repo: 'NeoSSHWinManager',
	},
	urls: [
		'https://github.com/gregorkrebs/NeoSSHWinManager/releases/download/v{version}/NeoSSHWinManager-Setup-{version}.exe',
	],
});

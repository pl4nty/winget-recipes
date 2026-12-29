export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'huvubb',
		repo: 'WimManager',
	},
	urls: [
		'https://github.com/huvubb/WimManager/releases/download/v{version}/wimmanager-windows-x64.zip',
	],
});

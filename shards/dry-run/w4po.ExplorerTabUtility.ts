export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'w4po',
		repo: 'ExplorerTabUtility',
	},
	urls: [
		'https://github.com/w4po/ExplorerTabUtility/releases/download/v{version}/ExplorerTabUtility_v{version}_Setup.exe',
	],
});

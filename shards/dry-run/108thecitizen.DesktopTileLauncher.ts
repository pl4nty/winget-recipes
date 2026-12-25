export default defineShard({
	strategy: 'github-release',
	github: {
		owner: '108thecitizen',
		repo: 'DesktopTileLauncher',
	},
	urls: [
		'https://github.com/108thecitizen/DesktopTileLauncher/releases/download/v{version}/DesktopTileLauncher-v{version}-onedir-win-x64.zip',
	],
});

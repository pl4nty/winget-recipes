export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'LANCommander',
		repo: 'LANCommander',
	},
	urls: [
		'https://github.com/LANCommander/LANCommander/releases/download/v{version}/LANCommander.Launcher-{version}-x64-Setup.exe',
		'https://github.com/LANCommander/LANCommander/releases/download/v{version}/LANCommander.Launcher-{version}-arm64-Setup.exe',
	],
});

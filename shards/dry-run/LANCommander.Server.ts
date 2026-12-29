export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'LANCommander',
		repo: 'LANCommander',
	},
	urls: [
		'https://github.com/LANCommander/LANCommander/releases/download/v{version}/LANCommander.Server-{version}-x64-Setup.exe',
		'https://github.com/LANCommander/LANCommander/releases/download/v{version}/LANCommander.Server-{version}-arm64-Setup.exe',
	],
});

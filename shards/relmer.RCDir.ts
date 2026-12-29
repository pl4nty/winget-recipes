export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'relmer',
		repo: 'RCDir',
	},
	urls: [
		'https://github.com/relmer/RCDir/releases/download/v{version}/rcdir.exe',
		'https://github.com/relmer/RCDir/releases/download/v{version}/rcdir-ARM64.exe',
	],
});

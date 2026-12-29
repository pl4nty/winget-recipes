export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'So2K',
		repo: 'UltraExplorer',
		method: 'api-list',
		kind: 'prerelease',
	},
	urls: [
		'https://github.com/So2K/UltraExplorer/releases/download/v{version}/UltraExplorer-Setup-x64.exe',
	],
});

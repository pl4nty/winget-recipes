export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'yenebeb',
		repo: 'yarc',
		method: 'api-list',
		kind: 'all',
	},
	urls: [
		'https://github.com/yenebeb/yarc/releases/download/v{version}/YARC-Setup-{version}-x64.exe',
		'https://github.com/yenebeb/yarc/releases/download/v{version}/YARC-Setup-{version}-arm64.exe',
	],
});

export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'DanTheMan827',
		repo: 'mbf-bridge',
		method: 'api-list',
		kind: 'all',
	},
	urls: [
		'https://github.com/DanTheMan827/mbf-bridge/releases/download/{github.rawTag}/mbf-bridge-windows-x64-release.zip',
		'https://github.com/DanTheMan827/mbf-bridge/releases/download/{github.rawTag}/mbf-bridge-windows-x86-release.zip',
	],
});

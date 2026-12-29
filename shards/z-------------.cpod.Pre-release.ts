export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'z-------------',
		repo: 'CPod',
		method: 'api-list',
		kind: 'prerelease',
	},
	urls: [
		'https://github.com/z-------------/CPod/releases/download/{github.rawTag}/CPod-Setup-{version}.exe',
	],
});

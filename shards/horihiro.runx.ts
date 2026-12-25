export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'horihiro',
		repo: 'runx',
		method: 'api-list',
		kind: 'all',
	},
	urls: [
		'https://github.com/horihiro/runx/releases/download/{github.rawTag}/runx-windows-amd64-v{version}.exe',
	],
});

export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'felipecrs',
		repo: 'clipboard-sync',
	},
	urls: [
		'https://github.com/felipecrs/clipboard-sync/releases/download/{github.rawTag}/Clipboard.Sync-{version}.Setup.exe',
	],
});

export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'TingPing',
		repo: 'plist-viewer',
	},
	urls: [
		'https://github.com/TingPing/plist-viewer/releases/download/{github.rawTag}/plist-viewer-{version}.exe',
	],
});

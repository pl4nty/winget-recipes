export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'schn4ppi',
		repo: 'SyncManga',
		tagRegex: /^v?\./,
	},
	urls: [
		'https://github.com/schn4ppi/SyncManga/releases/download/{github.rawTag}/SyncManga-Setup.exe',
	],
});

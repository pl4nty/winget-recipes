export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://api.boardmix.com/api/upgrade/desktop/bosyun/latest.yml',
	},
	releaseNotes: {
		releaseNotesUrl: 'https://boardmix.com/releases/',
	},
});

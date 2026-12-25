export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://stellary.co/downloads/desktop/latest.yml',
	},
	releaseNotes: {
		releaseNotesUrl: 'https://stellary.co/docs/changelog',
	},
});

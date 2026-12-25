export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://nasji.com/downloads/latest.yml',
	},
	releaseNotes: {
		releaseNotesUrl: 'https://nasji.com/download',
	},
});

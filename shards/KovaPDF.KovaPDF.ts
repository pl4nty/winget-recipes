export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://downloads.kovapdf.com/desktop/1.3.0/latest.yml',
	},
	releaseNotes: {
		releaseNotesUrl: 'https://www.kovapdf.com/desktop-app?v={version}',
	},
});

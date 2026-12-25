export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://static-cdn.descript.com/desktop/win32/x64/latest.yml',
	},
	releaseNotes: {
		releaseNotesUrl: 'https://feedback.descript.com/changelog',
	},
});

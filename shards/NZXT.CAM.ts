export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://nzxt-app.nzxt.com/latest.yml',
	},
	releaseNotes: {
		releaseNotesUrl: 'https://nzxt.com/pages/cam-release-notes',
	},
});

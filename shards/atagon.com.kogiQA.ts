export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://updater.kogiqa.com/release/latest.yml',
	},
	releaseNotes: {
		releaseNotesUrl: 'https://kogiqa.com/',
	},
});

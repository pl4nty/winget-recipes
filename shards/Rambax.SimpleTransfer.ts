export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://rambax.com/simpletransfer/desktop/latest.yml',
	},
	releaseNotes: {
		releaseNotesUrl: 'https://rambax.com/simpletransfer/desktop/',
	},
});

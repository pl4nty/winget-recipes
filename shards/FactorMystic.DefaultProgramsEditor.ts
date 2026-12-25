export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://defaultprogramseditor.com/files/DefaultProgramsEditor.zip'],
	state: {
		source: 'response-header',
		url: 'https://defaultprogramseditor.com/files/DefaultProgramsEditor.zip',
		header: 'last-modified',
	},
	releaseNotes: {
		releaseNotesUrl: 'https://defaultprogramseditor.com/changelog',
	},
	replace: true,
});

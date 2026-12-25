export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['https://www.gadwin.com/download/DiagramStudio_Setup.msi'],
	state: {
		source: 'response-header',
		url: 'https://www.gadwin.com/download/DiagramStudio_Setup.msi',
		header: 'last-modified',
	},
	releaseNotes: {
		releaseNotesUrl: 'https://www.gadwin.com/ds/',
	},
});

export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://crystalidea.com/anytoiso/release-notes',
		regex: /Version <u>(\d+(?:\.\d+)+)<\/u>/i,
	},
	urls: ['https://crystalidea.com/downloads/anytoiso_setup.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://crystalidea.com/anytoiso/release-notes',
	},
});

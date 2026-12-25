export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.mgtek.com/smartcard',
		regex: /smartcardtools\.zip, V(\d+(?:\.\d+)+)/i,
	},
	urls: [
		{
			url: 'https://www.mgtek.com/files/smartcardtools.zip',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.mgtek.com/smartcard',
	},
});

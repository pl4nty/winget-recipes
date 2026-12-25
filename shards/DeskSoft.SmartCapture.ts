export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.desksoft.com/SmartCapture_Version.htm',
		regex: /Version (\d+(?:\.\d+)+)<span/i,
	},
	urls: ['https://www.desksoft.com/Download/SCSetup.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.desksoft.com/SmartCapture_Version.htm',
	},
});

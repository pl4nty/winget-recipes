export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.desksoft.com/WindowManager_Version.htm',
		regex: /Version (\d+\.\d+\.\d+)/i,
	},
	urls: ['https://www.desksoft.com/Download/WMSetup.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.desksoft.com/WindowManager_Version.htm',
	},
});

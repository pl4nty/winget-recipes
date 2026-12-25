export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.desksoft.com/TypeButler_Version.htm',
		regex: /<p class=HF>Version (\d+(?:\.\d+)+)<span/i,
	},
	urls: ['https://www.desksoft.com/Download/TBSetup.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.desksoft.com/TypeButler_Version.htm',
	},
});

export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.desksoft.com/HardCopyPro_Version.htm',
		regex: /<p class=HF>Version (\d+(?:\.\d+)+)</i,
	},
	urls: ['https://www.desksoft.com/Download/HCSetup.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.desksoft.com/HardCopyPro_Version.htm',
	},
});

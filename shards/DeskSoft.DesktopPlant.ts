export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.desksoft.com/DesktopPlant_Version.htm',
		regex: /<p class=HF>Version (\d+(?:\.\d+)+)</i,
	},
	urls: ['https://www.desksoft.com/Download/DPSetup.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.desksoft.com/DesktopPlant_Version.htm',
	},
});

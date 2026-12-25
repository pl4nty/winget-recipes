export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.angusj.com/pdftkb/',
		regex: /Version (\d+(?:\.\d+)+)<br>\s*Last Updated/i,
	},
	urls: ['https://www.angusj.com/pdftkb/pdftkb_setup.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.angusj.com/pdftkb/',
	},
	replace: true,
});

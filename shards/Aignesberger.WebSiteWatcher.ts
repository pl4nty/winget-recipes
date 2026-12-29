export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.aignes.com/wsw_history.htm',
		regex: /Version \d{4} \((\d+\.\d+)\)/i,
	},
	urls: ['https://www.aignes.com/download/wswsetup.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.aignes.com/wsw_history.htm',
	},
});

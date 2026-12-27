export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.prestosoft.com/edp_examdiff.asp',
		regex:
			/^(?=[\s\S]*?"softwareVersion":"(?<version>\d+(?:\.\d+)+)")(?=[\s\S]*?file=ed(?<code>\d+)_setup\.exe)/i,
	},
	urls: ['https://www.prestosoft.com/download/ed{captures.code}_setup.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.prestosoft.com/edp_edhistory.asp',
	},
});

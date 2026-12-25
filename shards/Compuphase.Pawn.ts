export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.compuphase.com/pawn/pawn.htm',
		regex: /pawn-(\d+\.\d+\.\d+)\.exe/i,
	},
	urls: ['https://www.compuphase.com/pawn/pawn-{version}.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.compuphase.com/pawn/pawnhistory.htm',
	},
});

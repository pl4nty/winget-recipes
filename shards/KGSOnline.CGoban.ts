export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.gokgs.com/download.jsp',
		regex: /downloads for CGoban v(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://files.gokgs.com/javaBin/cgoban.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://files.gokgs.com/changeLog.txt',
	},
	replace: true,
});

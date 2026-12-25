export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.ubackup.com/download.html',
		regex: /<h2>What.s New in Version (\d+(?:\.\d+)+)<\/h2>/i,
	},
	urls: ['https://www.aomeiget.com/download/adb/AOMEIBackupperStd.exe'],
});

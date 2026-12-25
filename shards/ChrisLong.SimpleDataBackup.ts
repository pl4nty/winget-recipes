export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.ssesetup.com/download.html',
		regex: /SimpleDataBackup[\d-]+\.exe">[^<]*<\/a>\s*<i>Version (\d+(?:\.\d+)+)/i,
	},
	urls: ['https://www.simpledatabackup.net/downloads/SimpleDataBackup{version|.|-}.exe'],
});

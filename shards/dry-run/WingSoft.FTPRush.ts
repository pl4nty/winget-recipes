export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.wftpserver.com/releasenotes.htm',
		regex: />FTP\s*Rush\s*v(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://www.wftpserver.com/download/FTPRush-Setup.exe'],
});

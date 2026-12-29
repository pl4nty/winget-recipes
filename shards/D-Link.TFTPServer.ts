export default defineShard({
	strategy: 'static',
	version: {
		source: 'file',
	},
	urls: ['https://ftp.dlink.ru/pub/Software/DLinkTftpServer.exe'],
	state: {
		source: 'response-header',
		url: 'https://ftp.dlink.ru/pub/Software/DLinkTftpServer.exe',
		header: 'last-modified',
	},
	replace: true,
});

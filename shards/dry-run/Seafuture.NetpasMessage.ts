export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.netpas.net/download',
		regex: /">Version\s*(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://file.netpas.net/ftp/NetpasMessageSetup.exe'],
});

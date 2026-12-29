export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.netpas.net/download',
		regex: /">Windows\s*Version\s*(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://file.netpas.net/ftp/NetpasDistanceSetup.exe'],
});

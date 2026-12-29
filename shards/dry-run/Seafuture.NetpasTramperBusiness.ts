export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.netpas.net/support/quickHelpView/tb',
		regex: /%"\s*version="(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://file.netpas.net/ftp/NetpasTramperBusiness.exe'],
});

export default defineShard({
	strategy: 'page-match',
	version: '{version}.0',
	pageMatch: {
		url: 'https://www.iceni.com/infix_download.htm',
		regex: /v(\d+(?:\.\d+)+)\/InfixSetup\.exe/i,
	},
	urls: ['https://www.pdfeditor.biz/Infix7/v{version}/InfixSetup.exe'],
});

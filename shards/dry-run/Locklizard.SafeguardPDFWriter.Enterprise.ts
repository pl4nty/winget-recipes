export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://www.locklizard.com/download_pdf_writers/',
		regex: /SafeguardPDFWriter_Enterprise_v(\d+)\.exe/i,
	},
	urls: ['https://downloads.locklizard.com/SafeguardPDFWriter_Enterprise_v{version}.exe'],
});

export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['https://www.plotsoft.com/download/PDFill_FREE_PDF_Editor_Basic.msi'],
	state: {
		source: 'response-header',
		url: 'https://www.plotsoft.com/download/PDFill_FREE_PDF_Editor_Basic.msi',
		header: 'etag',
	},
});

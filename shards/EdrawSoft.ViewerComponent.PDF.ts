export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://www.edrawsoft.com/download/PDFViewerSetup.exe'],
	state: {
		source: 'response-header',
		url: 'https://www.edrawsoft.com/download/PDFViewerSetup.exe',
		header: 'last-modified',
	},
	replace: true,
});

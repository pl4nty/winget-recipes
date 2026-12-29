export default defineShard({
	strategy: 'static',
	version: {
		source: 'file',
	},
	urls: ['https://www.coolutils.com/Downloads/PDFCombinePro.exe'],
	state: {
		source: 'response-header',
		url: 'https://www.coolutils.com/Downloads/PDFCombinePro.exe',
		header: 'etag',
	},
	replace: true,
});

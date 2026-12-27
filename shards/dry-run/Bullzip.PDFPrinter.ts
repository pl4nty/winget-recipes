export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.bullzip.com/products/pdf/download.php',
		regex:
			/href=["']https:\/\/www2cdn\.bullzip\.com\/download\/pdf\/Setup_BullzipPDFPrinter_(\d+(?:_\d+)+)\.exe["']/i,
	},
	version: '{version|_|.}',
	urls: ['https://www2cdn.bullzip.com/download/pdf/Setup_BullzipPDFPrinter_{version}.exe'],
});

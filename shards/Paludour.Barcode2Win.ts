export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.paludour.net/Barcode2Win.html',
		regex: /href="Barcode2WinSetup(\d+)\.exe"/i,
	},
	version: {
		source: 'display',
	},
	urls: ['https://www.paludour.net/Barcode2WinSetup{version}.exe'],
});

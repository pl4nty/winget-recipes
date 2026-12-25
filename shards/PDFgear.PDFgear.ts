export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.pdfgear.com/download/',
		regex: /\/releases\/windows\/pdfgear_setup_v(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://downloadfiles.pdfgear.com/releases/windows/pdfgear_setup_v{version}.exe'],
});

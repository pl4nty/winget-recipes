export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://download.qoppa.com/pdfstudio/v2024/updates.xml',
		regex: /targetMediaFileId="13020"[^>]*newVersion="([\d.]+)"/i,
	},
	urls: [
		'https://download.qoppa.com/pdfstudio/v2024/PDFStudio_v{version|.|_}_win32.exe',
		'https://download.qoppa.com/pdfstudio/v2024/PDFStudio_v{version|.|_}_win64.exe',
	],
});

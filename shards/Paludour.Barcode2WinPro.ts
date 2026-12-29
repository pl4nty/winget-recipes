export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.paludour.net/Barcode2Win.html',
		regex: /Barcode2WinPro[\d.]*-x64\.exe<\/a> \(version (?<version>\d+\.\d+)/i,
	},
	version: '{version}.0',
	urls: ['https://www.paludour.net/Barcode2WinPro-x64.exe'],
});

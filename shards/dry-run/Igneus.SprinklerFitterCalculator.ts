export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.igneusinc.com/download.html',
		regex: /files\/SFC-Setup-(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://www.igneusinc.com/files/SFC-Setup-{version}.exe'],
});

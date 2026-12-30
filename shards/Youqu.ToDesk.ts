export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.todesk.com/download.html',
		regex: /ToDesk_(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://dl.todesk.com/irrigation/ToDesk_{version}.exe'],
});

export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.cypherix.com/cryptainer-le-download-center.html',
		regex: /download\/cryle(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://www.cypherix.com/download/cryle{version}.exe'],
});

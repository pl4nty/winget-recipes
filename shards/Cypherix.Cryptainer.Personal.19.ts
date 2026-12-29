export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.cypherix.com/cryptainer-pe-download-center.html',
		regex: /cryptainerpe(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://www.cypherix.com/download/cryptv{version}/cryptainerpe{version}.exe'],
});

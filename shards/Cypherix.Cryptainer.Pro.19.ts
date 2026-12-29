export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.cypherix.com/cryptainer-pro-download-center.html',
		regex: /cryptainer(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://www.cypherix.com/download/cryptv{version}/cryptainer{version}.exe'],
});

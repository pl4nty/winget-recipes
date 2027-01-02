export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.logviewplus.com/download.html',
		regex: /logviewplus_setup_(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://www.logviewplus.com/dist/previous/logviewplus_setup_{version}.exe'],
});

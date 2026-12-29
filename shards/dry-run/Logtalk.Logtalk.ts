export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://logtalk.org/download.html',
		regex: /logtalk-(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://logtalk.org/files/logtalk-{version}.exe'],
});

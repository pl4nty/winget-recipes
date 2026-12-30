export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.honor.com/cn/tech/honor-suite/',
		regex: />V(\d+(?:\.\d+)+) \|/i,
	},
	urls: ['https://service.hihonor.com/weknow/servlet/download/public?contextNo=W00066135'],
});

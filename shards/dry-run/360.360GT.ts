export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://browser.360.cn/gt/',
		regex: /360gt(\d+(?:\.\d+){3})\.exe/i,
	},
	urls: ['https://down.360safe.com/gt/360gt{version}.exe'],
});

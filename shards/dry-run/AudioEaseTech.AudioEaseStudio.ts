export default defineShard({
	strategy: 'page-match',
	version: '{version}.0',
	pageMatch: {
		url: 'http://www.audioeasetech.com.cn/',
		regex: /-slide-up"\s*style="animation-delay:(\d+(?:\.\d+)+)/i,
	},
	urls: ['http://www.audioeasetech.com.cn/Trial_win.exe'],
});

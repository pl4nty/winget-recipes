export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'http://www.360.cn/desktop/',
		regex: /360DesktopLite_zm(\d+)\.exe/i,
	},
	urls: ['https://down.360safe.com/DesktopLite/360DesktopLite_zm{version}.exe'],
});

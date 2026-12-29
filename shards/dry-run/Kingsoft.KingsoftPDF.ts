export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://www.wps.cn/product/kingsoftpdf',
		regex: /W\.P\.S\.(\d+(?:[._]\d+)+)\.exe/i,
	},
	urls: ['https://pacakge.cache.wpscdn.cn/wps/download/W.P.S.{version}.exe'],
});

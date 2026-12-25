export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'http://zbxt.ndrc.gov.cn/download',
		regex: /fgw-download\/ndrc-(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://devcdn.xylink.com/fgw-download/ndrc-{version}.exe'],
});

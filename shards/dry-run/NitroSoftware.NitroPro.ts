export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://downloads.gonitro.com/rss_feed/windows/14/retail/pro.rss',
		regex: />Version\s*(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://downloads.gonitro.com/professional_{version}/en/retail/nitro_pro14_ba_x64.msi'],
});

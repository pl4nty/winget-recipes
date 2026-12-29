export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://downloads.gonitro.com/rss_feed/windows/14/nls/pro.rss',
		regex: />Version\s*(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://downloads.gonitro.com/professional_{version}/en/nls/nitro_pro_nls_x64.msi'],
});

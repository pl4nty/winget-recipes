export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://www.wps.cn/product/kingsoftpdf',
		regex:
			/(?<url>https:\/\/pacakge\.cache\.wpscdn\.cn\/wps\/download\/W\.P\.S\.(?<version>\d+)_17\.12012\.exe)/i,
	},
	urls: ['{captures.url}'],
});

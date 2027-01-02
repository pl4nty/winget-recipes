export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'http://download.10jqka.com.cn/free/',
		regex: /(?<url>[^"'\s<>]*iwc_(?<version>\d+(?:\.\d+)+)\.exe)/i,
	},
	urls: ['{captures.url}'],
});

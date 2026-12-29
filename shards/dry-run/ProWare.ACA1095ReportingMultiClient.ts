export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://www.proware-cpa.biz/downloads.html',
		regex: /(?<link>https?:[^"'\s<>]*?setup\.exe)/i,
	},
	urls: ['{captures.link}'],
});

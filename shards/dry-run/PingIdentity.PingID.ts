export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://www.pingidentity.com/en/resources/downloads/pingid.html',
		regex: /(?<link>https?:[^"'\s<>]*?PingID\.exe)/i,
	},
	urls: ['{captures.link}'],
});

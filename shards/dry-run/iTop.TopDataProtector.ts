export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://www.itopvpn.com/top-data-protector/',
		regex: /(?<link>https?:[^"'\s<>]*?downloadtdp)/i,
	},
	urls: ['{captures.link}'],
});

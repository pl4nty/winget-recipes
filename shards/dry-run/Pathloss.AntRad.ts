export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://www.pathloss.com/antrad.html',
		regex: /(?<link>https?:[^"'\s<>]*?antrad_setup\.exe)/i,
	},
	urls: ['{captures.link}'],
});

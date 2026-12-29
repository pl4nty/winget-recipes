export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://videoconverter.wondershare.com/what-is-new.html',
		regex: /(?<link>https?:[^"'\s<>]*?uniconverter_64bit_[\d._-]+_full\d+\.exe)/i,
	},
	urls: ['{captures.link}'],
});

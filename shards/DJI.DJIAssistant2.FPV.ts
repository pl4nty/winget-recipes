export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://www.dji.com/downloads?site=brandsite&from=footer',
		regex: /(?<link>https?:[^"'\s<>]*?DJI\+Assistant\+2\+\(DJI\+FPV\+series\)\+[\d._-]+\.exe)/i,
	},
	urls: ['{captures.link}'],
	state: {
		source: 'value',
		value: '{version}',
	},
});

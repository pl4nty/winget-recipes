export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://www.powerarchiver.com/download-powerarchiver',
		regex: /(?<link>https?:[^"'\s<>]*?powarc\d+\.exe)/i,
	},
	urls: ['{captures.link}'],
	state: {
		source: 'value',
		value: '{version}',
	},
});

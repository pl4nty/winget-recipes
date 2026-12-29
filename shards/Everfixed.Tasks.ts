export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://everfixed.app/download',
		regex: /(?<link>https?:[^"'\s<>]*?Everfixed\.Tasks-win-Setup\.exe)/i,
	},
	urls: ['{captures.link}'],
	state: {
		source: 'value',
		value: '{version}',
	},
});

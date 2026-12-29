export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://legalhitech.com/reader/',
		regex: /(?<link>https?:[^"'\s<>]*?LHTReader_Win_Setup\.exe)/i,
	},
	urls: ['{captures.link}'],
	state: {
		source: 'value',
		value: '{version}',
	},
});

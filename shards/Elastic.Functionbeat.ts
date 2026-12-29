export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://www.elastic.co/downloads/beats/functionbeat',
		regex: /(?<link>https?:[^"'\s<>]*?functionbeat-[\d._-]+-windows-x86\.zip)/i,
	},
	urls: ['{captures.link}'],
	state: {
		source: 'value',
		value: '{version}',
	},
});

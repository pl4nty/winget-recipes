export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://www.dji.com/downloads/softwares/assistant-dji-2-for-mavic',
		regex: /(?<link>https?:[^"'\s<>]*?DJI\+Assistant\+2\+For\+Mavic\+[\d._-]+\.exe)/i,
	},
	urls: ['{captures.link}'],
	state: {
		source: 'value',
		value: '{version}',
	},
});

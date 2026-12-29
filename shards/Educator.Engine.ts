export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'display',
	},
	pageMatch: {
		url: 'https://www.educatorengine.com/html/sub01/sub0101.asp',
		regex: /(?<link>https?:[^"'\s<>]*?Educator\.Engine\.Production-[\d._-]+-x64\.msi)/i,
	},
	urls: ['{captures.link}'],
	state: {
		source: 'value',
		value: '{version}',
	},
});

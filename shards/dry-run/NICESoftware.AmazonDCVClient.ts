export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'display',
	},
	pageMatch: {
		url: 'https://www.amazondcv.com/',
		regex: /(?<link>https?:[^"'\s<>]*?nice-dcv-client-Release-[\d._-]+\.msi)/i,
	},
	urls: ['{captures.link}'],
});

export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'display',
	},
	pageMatch: {
		url: 'https://www.amazondcv.com/',
		regex: /(?<link>https?:[^"'\s<>]*?nice-dcv-server-x64-Release-[\d._-]+\.msi)/i,
	},
	urls: ['{captures.link}'],
});

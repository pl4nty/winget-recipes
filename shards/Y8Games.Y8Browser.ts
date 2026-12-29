export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://www.y8.com/download-app',
		regex: /(?<link>https?:[^"'\s<>]*?y8-browser-web-setup-[\d._-]+\.exe)/i,
	},
	urls: ['{captures.link}'],
	state: {
		source: 'value',
		value: '{version}',
	},
});

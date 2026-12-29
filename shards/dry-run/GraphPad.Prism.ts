export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'display',
	},
	pageMatch: {
		url: 'https://www.graphpad.com/updates',
		regex: /(?<link>https?:[^"'\s<>]*?InstallPrism\d+\.msi)/i,
	},
	urls: ['{captures.link}'],
});

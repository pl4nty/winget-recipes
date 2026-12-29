export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'display',
	},
	pageMatch: {
		url: 'https://updates.networkoptix.com/default/43821/windows/',
		regex: /(?<link>https?:[^"'\s<>]*?nxwitness-client-[\d._-]+-windows_x64\.exe)/i,
	},
	urls: ['{captures.link}'],
});

export default defineShard({
	strategy: 'page-match',
	version: { source: 'display' },
	pageMatch: {
		url: 'https://www.amazondcv.com/',
		regex: /(?<link>https?:[^"'\s<>]*?nice-dcv-session-manager-agent-x64-Release-[\d.]+-\d+\.msi)/i,
	},
	urls: ['{captures.link}'],
});

export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://www.freedownloadmanager.org/download.htm',
		regex: /(?<link>https?:[^"'\s<>]*?fdm_x64_setup\.exe)/i,
	},
	urls: ['{captures.link}'],
});

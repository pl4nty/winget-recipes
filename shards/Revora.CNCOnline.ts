export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://cnc-online.net/',
		regex: /(?<url>[^"'\s<>]*CNCOnline_(?<version>\d+(?:\.\d+)+)\.msi)/i,
	},
	urls: ['{captures.url}'],
});

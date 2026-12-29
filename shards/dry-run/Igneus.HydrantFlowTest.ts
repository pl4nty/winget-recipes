export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://www.igneusinc.com/download.html',
		regex: /(?<link>[^"'\s<>]*?Flow_Test_Setup\.exe)/i,
	},
	urls: ['https://www.igneusinc.com/{captures.link}'],
});

export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://www.proficad.com/download.aspx',
		regex: /(?<link>[^"'\s<>]*?setup_full\.exe)/i,
	},
	urls: ['https://www.proficad.com{captures.link}'],
});

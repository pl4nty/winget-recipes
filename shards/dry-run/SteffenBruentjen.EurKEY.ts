export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://eurkey.steffen.bruentjen.eu/download.html?lang=de',
		regex: /(?<link>[^"'\s<>]*?eurkey\d+\.zip)/i,
	},
	urls: ['https://eurkey.steffen.bruentjen.eu/{captures.link}'],
});

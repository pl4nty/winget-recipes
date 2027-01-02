export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://scriber.paodingai.com/',
		regex: /(?<url>[^"'\s<>]*Scriber_(?<version>\d+(?:\.\d+)+)\.exe)/i,
	},
	urls: ['{captures.url}'],
});

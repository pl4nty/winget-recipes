export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.techpowerup.com/gpuz/',
		regex: /(?<url>[^"'\s<>]*GPU-Z\.(?<version>\d+(?:\.\d+)+)\.exe)/i,
	},
	urls: ['{captures.url}'],
});

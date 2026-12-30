export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.techpowerup.com/download/techpowerup-throttlestop/',
		regex: /(?<url>[^"'\s<>]*ThrottleStop_(?<version>\d+(?:\.\d+)+)\.zip)/i,
	},
	urls: ['{captures.url}'],
});

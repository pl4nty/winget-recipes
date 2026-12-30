export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://chatterfly.tencent.com/',
		regex:
			/(?<url>https:\/\/chatterfly\.gtimg\.com\/fe\/pkg\/\d+\/Chatterfly_V(?<version>\d+(?:\.\d+)+)\.exe)/i,
	},
	urls: ['{captures.url}'],
});

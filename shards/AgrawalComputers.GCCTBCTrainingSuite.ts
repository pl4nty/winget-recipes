export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.agrawalcomputers.com/gcctbc',
		regex: /(?<url>[^"'\s<>]*GCC-TBC_Training_Suite_v(?<version>\d+(?:\.\d+)+)\.zip)/i,
	},
	urls: ['{captures.url}'],
});

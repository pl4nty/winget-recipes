export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.alcpu.com/CoreTemp/',
		regex: /(?<link>https:\/\/www\.alcpu\.com\/CoreTemp\/Core-Temp-setup-v(?<version>\d+(?:\.\d+)+)\.\d+\.exe)/i,
	},
	urls: ['{captures.link}'],
});

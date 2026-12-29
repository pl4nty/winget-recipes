export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.cypherix.com/cryptainer-pro-download-center.html',
		regex: /(?<link>[^"'\s<>]*?cryptainer(?<version>\d+(?:\.\d+)+)\.exe)/i,
	},
	urls: ['https://www.cypherix.com/{captures.link}'],
});

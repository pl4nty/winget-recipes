export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.cypherix.com/cryptainer-pe-download-center.html',
		regex: /(?<link>[^"'\s<>]*?cryptainerpe(?<version>\d+(?:\.\d+)+)\.exe)/i,
	},
	urls: ['https://www.cypherix.com/{captures.link}'],
});

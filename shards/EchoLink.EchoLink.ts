export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.echolink.org/download.htm',
		regex: /cloudfront\.net\/EchoLinkSetup-(?<version>\d+-\d+-\d+)\.exe/i,
	},
	version: {
		source: 'product',
	},
	urls: ['https://d34yfhzor7jtt3.cloudfront.net/EchoLinkSetup-{version}.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.echolink.org/news.htm',
	},
});

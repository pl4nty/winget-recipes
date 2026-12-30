export default defineShard({
	strategy: 'page-match',
	version: '{version}.0',
	pageMatch: {
		url: 'https://www.quark.com/support/installers',
		regex: /utm_content=quv(?<version>\d+(?:\.\d+)+)&#038;file_url=(?<url>[^"]+_Win\.zip)/i,
	},
	urls: ['{captures.url}'],
});

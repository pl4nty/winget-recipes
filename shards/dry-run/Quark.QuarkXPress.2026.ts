export default defineShard({
	strategy: 'page-match',
	version: '{version}.0',
	pageMatch: {
		url: 'https://www.quark.com/support/installers',
		regex: /utm_content=qxp2026v(?<version>\d+(?:\.\d+)+)&#038;file_url=(?<url>[^"]+\.zip)/i,
	},
	urls: ['{captures.url}'],
});

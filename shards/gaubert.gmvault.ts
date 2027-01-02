export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'http://gmvault.org',
		regex: /(?<url>[^"'\s<>]*gmvault_installer_v(?<version>\d+(?:\.\d+)+)\.exe)/i,
	},
	urls: ['{captures.url}'],
});

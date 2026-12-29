export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'display',
	},
	pageMatch: {
		url: 'https://secure.logmein.com/versioncheck_hamachi.asp?os=win64&majorosver=10&minorosver=0&buildosver=22000',
		regex: /(?<link>https?:[^"'\s<>]*?Hamachi\.msi)/i,
	},
	urls: ['{captures.link}'],
});

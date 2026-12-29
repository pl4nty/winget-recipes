export default defineShard({
	strategy: 'page-match',
	version: '{version}.0',
	pageMatch: {
		url: 'https://www.gimp.org/downloads/',
		regex: /(?<link>[^"'\s<>]*?gimp-(?<version>3(?:\.\d+)+)-setup\.exe)/i,
	},
	urls: ['https:{captures.link}'],
});

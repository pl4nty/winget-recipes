export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://dunebits.com/haul-download-manager/',
		regex: /(?<link>[^"'\s<>]*?Haul_(?<version>\d+(?:\.\d+)+)_x64-setup\.exe)/i,
	},
	urls: ['https://haul.dunebits.com{captures.link}'],
	releaseNotes: {
		releaseNotesUrl: 'https://dunebits.com/haul-download-manager/changelog/',
	},
});

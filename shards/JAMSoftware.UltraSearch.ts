export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.jam-software.com/ultrasearch/changes.shtml',
		regex: /collapsed-item__ttl">Version (?<version>\d+(?:\.\d+)+)</i,
	},
	urls: ['https://downloads.jam-software.de/ultrasearch/UltraSearch-Setup.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.jam-software.com/ultrasearch/changes.shtml',
	},
});

export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.coppergoosetech.com/whats-new',
		regex: /<article id="v[\d-]+"><h2[^>]*>(?<version>\d+(?:\.\d+)+)</i,
	},
	urls: ['https://www.coppergoosetech.com/downloads/CopperGooseSetup-{version}.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.coppergoosetech.com/whats-new#v{version|.|-}',
	},
});

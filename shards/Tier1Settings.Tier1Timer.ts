export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://tier1settings.com/tier1timer/',
		regex: /"softwareVersion":"(\d+(?:\.\d+)+)"/i,
	},
	urls: ['https://tier1settings.com/tier1timer/downloads/Tier1Timer-{version}.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://tier1settings.com/tier1timer/',
	},
});

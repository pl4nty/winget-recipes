export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.binisoft.org/changelog.txt',
		regex: /What's new in version (\d+(?:\.\d+)+) - \([^)]*\)(?! - BETA)/i,
	},
	urls: ['https://www.binisoft.org/download/wfc6setup.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.binisoft.org/changelog.txt',
	},
});

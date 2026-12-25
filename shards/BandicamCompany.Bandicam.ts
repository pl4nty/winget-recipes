export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.bandicam.com/downloads/version_history/',
		regex: /data-bandicam-release="full">v\s*(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://dl.bandicam.com/bdcamsetup.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.bandicam.com/downloads/version_history/',
	},
});

export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.burnaware.com/download.html',
		regex: /downloads\/burnaware_free_(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://www.burnaware.com/downloads/burnaware_free_{version}.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.burnaware.com/whats-new.html',
	},
});

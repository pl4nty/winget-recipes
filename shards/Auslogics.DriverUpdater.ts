export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.auslogics.com/en/software/driver-updater/',
		regex: /Version (\d+(?:\.\d+)+) \|/i,
	},
	urls: ['https://downloads.auslogics.com/en/driver-updater/auslogics-driver-updater-setup.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.auslogics.com/en/software/driver-updater/ajax/history/',
	},
	replace: true,
});

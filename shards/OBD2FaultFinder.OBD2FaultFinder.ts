export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://obd2faultfinder.com',
		regex:
			/https:\/\/dl\.obd2faultfinder\.com\/OBD2-FaultFinder-(?<version>\d+(?:\.\d+)+)-win\.exe/i,
	},
	urls: ['https://dl.obd2faultfinder.com/OBD2-FaultFinder-{version}-win.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://obd2faultfinder.com',
	},
});

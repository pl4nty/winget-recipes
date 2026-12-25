export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.digital-devices.eu/tools',
		regex: /\/downloads-www\/tools\/DD_TV_setup_(\d+(?:\.\d+)+)\.exe/i,
	},
	version: '{version}.0',
	urls: ['https://www.digital-devices.eu/downloads-www/tools/DD_TV_setup_{version}.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.digital-devices.eu/tools',
	},
});

export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['https://www.digitalvolcano.co.uk/download/DuplicateCleanerPro4_setup.exe'],
	state: {
		source: 'response-header',
		url: 'https://www.digitalvolcano.co.uk/download/DuplicateCleanerPro4_setup.exe',
		header: 'last-modified',
	},
	releaseNotes: {
		releaseNotesUrl: 'https://www.digitalvolcano.co.uk/dcchangelog.html',
	},
	replace: true,
});

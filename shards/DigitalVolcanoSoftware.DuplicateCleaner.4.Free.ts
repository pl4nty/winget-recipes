export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: [
		{
			url: 'https://www.digitalvolcano.co.uk/download/DuplicateCleanerFree4_setup.exe',
			overrides: {
				Architecture: 'neutral',
			},
		},
	],
	state: {
		source: 'response-header',
		url: 'https://www.digitalvolcano.co.uk/download/DuplicateCleanerFree4_setup.exe',
		header: 'last-modified',
	},
	replace: true,
	releaseNotes: {
		releaseNotesUrl: 'https://www.digitalvolcano.co.uk/dcchangelog.html',
	},
});

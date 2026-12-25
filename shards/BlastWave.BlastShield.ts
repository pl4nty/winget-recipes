export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['https://dl.blastwave.io/client/BlastShield.msi'],
	state: {
		source: 'response-header',
		url: 'https://dl.blastwave.io/client/BlastShield.msi',
		header: 'etag',
	},
	replace: true,
	releaseNotes: {
		releaseNotesUrl: 'https://www.blastwave.com/release-notes',
	},
});

export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['https://www.quicksfv.org/quicksfv-setup64.msi'],
	state: {
		source: 'response-header',
		url: 'https://www.quicksfv.org/quicksfv-setup64.msi',
		header: 'last-modified',
	},
	releaseNotes: {
		releaseNotesUrl: 'https://www.quicksfv.org/',
	},
	replace: true,
});

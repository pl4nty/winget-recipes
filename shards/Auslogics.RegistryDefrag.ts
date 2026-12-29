export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://downloads.auslogics.com/en/registry-defrag/auslogics-registry-defrag-setup.exe'],
	state: {
		source: 'response-header',
		url: 'https://downloads.auslogics.com/en/registry-defrag/auslogics-registry-defrag-setup.exe',
		header: 'etag',
	},
	replace: true,
	releaseNotes: {
		releaseNotesUrl: 'https://www.auslogics.com/en/software/registry-defrag/ajax/history/',
	},
});

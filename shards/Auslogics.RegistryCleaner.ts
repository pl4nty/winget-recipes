export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		'https://downloads.auslogics.com/en/registry-cleaner/auslogics-registry-cleaner-setup.exe',
	],
	state: {
		source: 'response-header',
		url: 'https://downloads.auslogics.com/en/registry-cleaner/auslogics-registry-cleaner-setup.exe',
		header: 'etag',
	},
	replace: true,
	releaseNotes: {
		releaseNotesUrl: 'https://www.auslogics.com/en/software/registry-cleaner/ajax/history/',
	},
});

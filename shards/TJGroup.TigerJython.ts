export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: [
		'https://tjgroup.ch/download/TigerJython.msi',
		'https://tjgroup.ch/download/TigerJython32.msi',
	],
	state: {
		source: 'response-header',
		url: 'https://tjgroup.ch/download/TigerJython.msi',
		header: 'etag',
	},
	releaseNotes: {
		releaseNotesUrl: 'https://www.tigerjython.ch/en/products/download',
	},
	replace: true,
});

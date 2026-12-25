export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.raimersoft.com/php/tapinradio_release.php',
		regex: /<h2>Version (\d+(?:\.\d+)+)<\/h2>/i,
	},
	urls: [
		'https://www.raimersoft.com/downloads/tapinradio_setup_x32.exe',
		'https://www.raimersoft.com/downloads/tapinradio_setup_x64.exe',
	],
	releaseNotes: {
		source: 'html',
		sourceUrl: 'https://www.raimersoft.com/php/tapinradio_release.php',
		releaseNotesUrl: 'https://www.raimersoft.com/php/tapinradio_release.php',
		cleanup: false,
	},
	replace: true,
});

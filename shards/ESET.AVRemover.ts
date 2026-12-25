export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		'https://download.eset.com/special/avremover/avremover_nt64_enu.exe',
		'https://download.eset.com/special/avremover/avremover_nt32_enu.exe',
	],
	state: {
		source: 'response-header',
		url: 'https://download.eset.com/special/avremover/avremover_nt64_enu.exe',
		header: 'etag',
	},
	releaseNotes: {
		releaseNotesUrl: 'https://www.eset.com/int/support/av-remover/',
	},
	replace: true,
});

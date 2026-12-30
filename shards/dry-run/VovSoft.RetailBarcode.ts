export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vovsoft.com/version-history/retail-barcode/',
		regex: /<span class="notranslate">Retail Barcode (?<version>\d+\.\d+)<\/span>/i,
	},
	version: '{version}.0.0',
	urls: [
		'https://files.vovsoft.com/retail-barcode.exe',
		'https://files.vovsoft.com/retail-barcode-portable.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/retail-barcode/',
	},
});

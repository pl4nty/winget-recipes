export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vovsoft.com/version-history/bulk-barcode-generator/',
		regex: /<span class="notranslate">Bulk Barcode Generator (?<version>\d+\.\d+)<\/span>/i,
	},
	version: '{version}.0.0',
	urls: [
		'https://files.vovsoft.com/bulk-barcode-generator.exe',
		'https://files.vovsoft.com/bulk-barcode-generator-portable.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/bulk-barcode-generator/',
	},
});

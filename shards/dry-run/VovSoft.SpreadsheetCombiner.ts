export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vovsoft.com/version-history/spreadsheet-combiner/',
		regex: /<span class="notranslate">Spreadsheet Combiner (?<version>\d+\.\d+)<\/span>/i,
	},
	version: '{version}.0.0',
	urls: [
		'https://files.vovsoft.com/spreadsheet-combiner.exe',
		'https://files.vovsoft.com/spreadsheet-combiner-portable.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/spreadsheet-combiner/',
	},
});

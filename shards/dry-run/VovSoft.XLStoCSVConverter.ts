export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vovsoft.com/version-history/xls-to-csv-converter/',
		regex: /<span class="notranslate">XLS to CSV Converter (?<version>\d+\.\d+)<\/span>/i,
	},
	version: '{version}.0.0',
	urls: [
		'https://files.vovsoft.com/xls-to-csv-converter.exe',
		'https://files.vovsoft.com/xls-to-csv-converter-portable.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/xls-to-csv-converter/',
	},
});

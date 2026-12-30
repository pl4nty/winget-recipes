export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vovsoft.com/version-history/csv-splitter/',
		regex: /<span class="notranslate">CSV Splitter (?<version>\d+\.\d+)<\/span>/i,
	},
	version: '{version}.0.0',
	urls: [
		'https://files.vovsoft.com/csv-splitter.exe',
		'https://files.vovsoft.com/csv-splitter-portable.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/csv-splitter/',
	},
});

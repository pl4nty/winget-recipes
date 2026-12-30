export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vovsoft.com/version-history/xml-to-csv-converter/',
		regex: /<span class="notranslate">XML to CSV Converter (?<version>\d+\.\d+)<\/span>/i,
	},
	version: '{version}.0.0',
	urls: [
		'https://files.vovsoft.com/xml-to-csv-converter.exe',
		'https://files.vovsoft.com/xml-to-csv-converter-portable.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/xml-to-csv-converter/',
	},
});

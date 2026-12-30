export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vovsoft.com/version-history/json-to-csv-converter/',
		regex: /<span class="notranslate">JSON to CSV Converter (?<version>\d+\.\d+)<\/span>/i,
	},
	version: '{version}.0.0',
	urls: [
		{
			url: 'https://files.vovsoft.com/json-to-csv-converter.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
		'https://files.vovsoft.com/json-to-csv-converter-portable.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/json-to-csv-converter/',
	},
});

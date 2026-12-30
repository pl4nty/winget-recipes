export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vovsoft.com/version-history/text-statistics-analyzer/',
		regex: /<span class="notranslate">Text Statistics Analyzer (?<version>\d+\.\d+)<\/span>/i,
	},
	version: '{version}.0.0',
	urls: [
		{
			url: 'https://files.vovsoft.com/text-statistics-analyzer.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
		'https://files.vovsoft.com/text-statistics-analyzer-portable.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/text-statistics-analyzer/',
	},
});

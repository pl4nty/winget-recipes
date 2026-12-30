export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vovsoft.com/version-history/log-analyzer/',
		regex: /<span class="notranslate">Log Analyzer (?<version>\d+\.\d+)<\/span>/i,
	},
	version: '{version}.0.0',
	urls: [
		'https://files.vovsoft.com/log-analyzer.exe',
		'https://files.vovsoft.com/log-analyzer-portable.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/log-analyzer/',
	},
});

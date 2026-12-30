export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vovsoft.com/version-history/ip-scanner/',
		regex: /<span class="notranslate">IP Scanner (?<version>\d+\.\d+)<\/span>/i,
	},
	version: '{version}.0.0',
	urls: [
		'https://files.vovsoft.com/ip-scanner.exe',
		'https://files.vovsoft.com/ip-scanner-portable.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/ip-scanner/',
	},
});

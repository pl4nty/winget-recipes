export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vovsoft.com/version-history/executable-bit-scanner/',
		regex: /<span class="notranslate">Executable Bit Scanner (?<version>\d+\.\d+)<\/span>/i,
	},
	version: '{version}.0.0',
	urls: [
		'https://files.vovsoft.com/executable-bit-scanner.exe',
		'https://files.vovsoft.com/executable-bit-scanner-portable.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/executable-bit-scanner/',
	},
});

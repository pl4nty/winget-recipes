export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vovsoft.com/version-history/syslog-server/',
		regex: /<span class="notranslate">Syslog Server (?<version>\d+\.\d+)<\/span>/i,
	},
	version: '{version}.0.0',
	urls: [
		'https://files.vovsoft.com/syslog-server.exe',
		'https://files.vovsoft.com/syslog-server-portable.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/syslog-server/',
	},
});

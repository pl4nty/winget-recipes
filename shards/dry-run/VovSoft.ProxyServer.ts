export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vovsoft.com/version-history/proxy-server/',
		regex: /<span class="notranslate">Proxy Server (?<version>\d+\.\d+)<\/span>/i,
	},
	version: '{version}.0.0',
	urls: [
		'https://files.vovsoft.com/proxy-server.exe',
		'https://files.vovsoft.com/proxy-server-portable.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/proxy-server/',
	},
});

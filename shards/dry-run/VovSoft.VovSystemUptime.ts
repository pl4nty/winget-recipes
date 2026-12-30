export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vovsoft.com/version-history/vov-system-uptime/',
		regex: /<span class="notranslate">Vov System Uptime (?<version>\d+\.\d+)<\/span>/i,
	},
	version: '{version}.0.0',
	urls: [
		'https://files.vovsoft.com/vov-system-uptime.exe',
		'https://files.vovsoft.com/vov-system-uptime-portable.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/vov-system-uptime/',
	},
});

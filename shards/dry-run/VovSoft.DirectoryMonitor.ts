export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vovsoft.com/version-history/directory-monitor/',
		regex: /<span class="notranslate">Directory Monitor (?<version>\d+\.\d+)<\/span>/i,
	},
	version: '{version}.0.0',
	urls: [
		'https://files.vovsoft.com/directory-monitor.exe',
		'https://files.vovsoft.com/directory-monitor-portable.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/directory-monitor/',
	},
});

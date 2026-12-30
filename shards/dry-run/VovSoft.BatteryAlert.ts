export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vovsoft.com/version-history/battery-alert/',
		regex: /<span class="notranslate">Battery Alert (?<version>\d+\.\d+)<\/span>/i,
	},
	version: '{version}.0.0',
	urls: [
		'https://files.vovsoft.com/battery-alert.exe',
		'https://files.vovsoft.com/battery-alert-portable.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/battery-alert/',
	},
});

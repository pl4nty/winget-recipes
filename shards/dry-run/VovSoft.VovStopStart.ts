export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vovsoft.com/version-history/vov-stop-start/',
		regex: /<span class="notranslate">Vov Stop Start (?<version>\d+\.\d+)<\/span>/i,
	},
	version: '{version}.0.0',
	urls: [
		'https://files.vovsoft.com/vov-stop-start.exe',
		'https://files.vovsoft.com/vov-stop-start-portable.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/vov-stop-start/',
	},
});

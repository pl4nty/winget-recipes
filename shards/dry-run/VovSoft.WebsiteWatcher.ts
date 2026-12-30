export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vovsoft.com/version-history/website-watcher/',
		regex: /<span class="notranslate">Website Watcher (?<version>\d+\.\d+)<\/span>/i,
	},
	version: '{version}.0.0',
	urls: [
		'https://files.vovsoft.com/website-watcher.exe',
		'https://files.vovsoft.com/website-watcher-portable.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/website-watcher/',
	},
});

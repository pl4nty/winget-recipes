export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vovsoft.com/version-history/cryptocurrency-tracker/',
		regex: /<span class="notranslate">Cryptocurrency Tracker (?<version>\d+\.\d+)<\/span>/i,
	},
	version: '{version}.0.0',
	urls: [
		'https://files.vovsoft.com/cryptocurrency-tracker.exe',
		'https://files.vovsoft.com/cryptocurrency-tracker-portable.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/cryptocurrency-tracker/',
	},
});

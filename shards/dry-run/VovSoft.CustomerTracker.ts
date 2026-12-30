export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vovsoft.com/version-history/customer-tracker/',
		regex: /<span class="notranslate">Customer Tracker (?<version>\d+\.\d+)<\/span>/i,
	},
	version: '{version}.0.0',
	urls: [
		'https://files.vovsoft.com/customer-tracker.exe',
		'https://files.vovsoft.com/customer-tracker-portable.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/customer-tracker/',
	},
});

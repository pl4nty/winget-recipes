export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vovsoft.com/version-history/prime-number-counter/',
		regex: /<span class="notranslate">Prime Number Counter (?<version>\d+\.\d+)<\/span>/i,
	},
	version: '{version}.0.0',
	urls: [
		'https://files.vovsoft.com/prime-number-counter.exe',
		'https://files.vovsoft.com/prime-number-counter-portable.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/prime-number-counter/',
	},
});

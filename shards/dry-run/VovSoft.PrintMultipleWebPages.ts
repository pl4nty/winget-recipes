export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vovsoft.com/version-history/print-multiple-web-pages/',
		regex: /<span class="notranslate">Print Multiple Web Pages (?<version>\d+\.\d+)<\/span>/i,
	},
	version: '{version}.0.0',
	urls: [
		'https://files.vovsoft.com/print-multiple-web-pages.exe',
		'https://files.vovsoft.com/print-multiple-web-pages-portable.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/print-multiple-web-pages/',
	},
});

export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vovsoft.com/version-history/vov-sticky-notes/',
		regex: /<span class="notranslate">Vov Sticky Notes (?<version>\d+\.\d+)<\/span>/i,
	},
	version: '{version}.0.0',
	urls: [
		'https://files.vovsoft.com/vov-sticky-notes.exe',
		'https://files.vovsoft.com/vov-sticky-notes-portable.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/vov-sticky-notes/',
	},
});

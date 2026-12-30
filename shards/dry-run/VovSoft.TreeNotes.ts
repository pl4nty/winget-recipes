export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vovsoft.com/version-history/tree-notes/',
		regex: /<span class="notranslate">Tree Notes (?<version>\d+\.\d+)<\/span>/i,
	},
	version: '{version}.0.0',
	urls: [
		'https://files.vovsoft.com/tree-notes.exe',
		'https://files.vovsoft.com/tree-notes-portable.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/tree-notes/',
	},
});

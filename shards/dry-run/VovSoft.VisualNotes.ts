export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vovsoft.com/version-history/visual-notes/',
		regex: /<span class="notranslate">Visual Notes (?<version>\d+\.\d+)<\/span>/i,
	},
	version: '{version}.0.0',
	urls: [
		'https://files.vovsoft.com/visual-notes.exe',
		'https://files.vovsoft.com/visual-notes-portable.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/visual-notes/',
	},
});

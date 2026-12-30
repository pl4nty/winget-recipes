export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vovsoft.com/version-history/picture-puzzle/',
		regex: /<span class="notranslate">Picture Puzzle (?<version>\d+\.\d+)<\/span>/i,
	},
	version: '{version}.0.0',
	urls: [
		'https://files.vovsoft.com/picture-puzzle.exe',
		'https://files.vovsoft.com/picture-puzzle-portable.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/picture-puzzle/',
	},
});

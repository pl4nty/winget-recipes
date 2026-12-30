export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vovsoft.com/version-history/keyboard-soundboard/',
		regex: /<span class="notranslate">Keyboard Soundboard (?<version>\d+\.\d+)<\/span>/i,
	},
	version: '{version}.0.0',
	urls: [
		'https://files.vovsoft.com/keyboard-soundboard.exe',
		'https://files.vovsoft.com/keyboard-soundboard-portable.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/keyboard-soundboard/',
	},
});

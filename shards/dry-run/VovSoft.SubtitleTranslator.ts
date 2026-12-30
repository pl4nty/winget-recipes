export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vovsoft.com/version-history/subtitle-translator/',
		regex: /<span class="notranslate">Subtitle Translator (?<version>\d+\.\d+)<\/span>/i,
	},
	version: '{version}.0.0',
	urls: [
		'https://files.vovsoft.com/subtitle-translator.exe',
		'https://files.vovsoft.com/subtitle-translator-portable.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/subtitle-translator/',
	},
});

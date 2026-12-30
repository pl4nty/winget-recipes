export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vovsoft.com/version-history/speech-to-text-converter/',
		regex: /<span class="notranslate">Speech to Text Converter (?<version>\d+\.\d+)<\/span>/i,
	},
	version: '{version}.0.0',
	urls: [
		'https://files.vovsoft.com/speech-to-text-converter.exe',
		'https://files.vovsoft.com/speech-to-text-converter-portable.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/speech-to-text-converter/',
	},
});

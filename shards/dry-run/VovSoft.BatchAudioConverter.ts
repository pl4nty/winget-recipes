export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vovsoft.com/version-history/batch-audio-converter/',
		regex: /<span class="notranslate">Batch Audio Converter (?<version>\d+\.\d+)<\/span>/i,
	},
	version: '{version}.0.0',
	urls: [
		'https://files.vovsoft.com/batch-audio-converter.exe',
		'https://files.vovsoft.com/batch-audio-converter-portable.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/batch-audio-converter/',
	},
});

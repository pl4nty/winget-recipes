export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vovsoft.com/version-history/text-decoder-and-encoder/',
		regex: /<span class="notranslate">Text Decoder And Encoder (?<version>\d+\.\d+)<\/span>/i,
	},
	version: '{version}.0.0',
	urls: [
		'https://files.vovsoft.com/text-decoder-and-encoder.exe',
		'https://files.vovsoft.com/text-decoder-and-encoder-portable.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/text-decoder-and-encoder/',
	},
});

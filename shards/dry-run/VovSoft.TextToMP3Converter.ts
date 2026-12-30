export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vovsoft.com/version-history/text-to-mp3-converter/',
		regex: /<span class="notranslate">Text to MP3 Converter (?<version>\d+\.\d+)<\/span>/i,
	},
	version: '{version}.0.0',
	urls: [
		'https://files.vovsoft.com/text-to-mp3-converter.exe',
		'https://files.vovsoft.com/text-to-mp3-converter-portable.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/text-to-mp3-converter/',
	},
});

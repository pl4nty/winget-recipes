export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vovsoft.com/version-history/text-to-image-converter/',
		regex: /<span class="notranslate">Text to Image Converter (?<version>\d+\.\d+)<\/span>/i,
	},
	version: '{version}.0.0',
	urls: [
		'https://files.vovsoft.com/text-to-image-converter.exe',
		'https://files.vovsoft.com/text-to-image-converter-portable.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/text-to-image-converter/',
	},
});

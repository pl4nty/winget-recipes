export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vovsoft.com/version-history/pdf-to-image-converter/',
		regex: /<span class="notranslate">PDF to Image Converter (?<version>\d+\.\d+)<\/span>/i,
	},
	version: '{version}.0.0',
	urls: [
		'https://files.vovsoft.com/pdf-to-image-converter.exe',
		'https://files.vovsoft.com/pdf-to-image-converter-portable.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/pdf-to-image-converter/',
	},
});

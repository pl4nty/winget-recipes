export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vovsoft.com/version-history/image-to-pdf-converter/',
		regex: /<span class="notranslate">Image to PDF Converter (\d+\.\d+)<\/span>/i,
	},
	version: '{version}.0.0',
	urls: [
		'https://files.vovsoft.com/image-to-pdf-converter.exe',
		'https://files.vovsoft.com/image-to-pdf-converter-portable.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/image-to-pdf-converter/',
	},
});

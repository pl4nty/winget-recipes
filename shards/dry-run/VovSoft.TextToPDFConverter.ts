export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vovsoft.com/version-history/text-to-pdf-converter/',
		regex: /<span class="notranslate">Text to PDF Converter (?<version>\d+\.\d+)<\/span>/i,
	},
	version: '{version}.0.0',
	urls: [
		'https://files.vovsoft.com/text-to-pdf-converter.exe',
		'https://files.vovsoft.com/text-to-pdf-converter-portable.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/text-to-pdf-converter/',
	},
});

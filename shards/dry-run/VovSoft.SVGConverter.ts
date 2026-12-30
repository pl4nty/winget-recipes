export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vovsoft.com/version-history/svg-converter/',
		regex: /<span class="notranslate">SVG Converter (\d+\.\d+)<\/span>/i,
	},
	version: '{version}.0.0',
	urls: [
		'https://files.vovsoft.com/svg-converter.exe',
		'https://files.vovsoft.com/svg-converter-portable.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/svg-converter/',
	},
});

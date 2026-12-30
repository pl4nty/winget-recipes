export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vovsoft.com/version-history/screen-reader/',
		regex: /<span class="notranslate">Screen Reader (?<version>\d+\.\d+)<\/span>/i,
	},
	version: '{version}.0.0',
	urls: [
		'https://files.vovsoft.com/screen-reader.exe',
		'https://files.vovsoft.com/screen-reader-portable.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/screen-reader/',
	},
});

export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vovsoft.com/version-history/dummy-file-generator/',
		regex: /<span class="notranslate">Dummy File Generator (?<version>\d+\.\d+)<\/span>/i,
	},
	version: '{version}.0.0',
	urls: [
		'https://files.vovsoft.com/dummy-file-generator.exe',
		'https://files.vovsoft.com/dummy-file-generator-portable.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/dummy-file-generator/',
	},
});

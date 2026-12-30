export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vovsoft.com/version-history/text-edit-plus/',
		regex: /<span class="notranslate">Text Edit Plus (?<version>\d+\.\d+)<\/span>/i,
	},
	version: '{version}.0.0',
	urls: [
		'https://files.vovsoft.com/text-edit-plus.exe',
		'https://files.vovsoft.com/text-edit-plus-portable.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/text-edit-plus/',
	},
});

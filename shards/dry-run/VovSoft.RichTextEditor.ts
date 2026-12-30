export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vovsoft.com/version-history/rich-text-editor/',
		regex: /<span class="notranslate">Rich Text Editor (?<version>\d+\.\d+)<\/span>/i,
	},
	version: '{version}.0.0',
	urls: [
		'https://files.vovsoft.com/rich-text-editor.exe',
		'https://files.vovsoft.com/rich-text-editor-portable.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/rich-text-editor/',
	},
});

export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vovsoft.com/version-history/copy-files-into-multiple-folders/',
		regex:
			/<span class="notranslate">Copy Files Into Multiple Folders (?<version>\d+\.\d+)<\/span>/i,
	},
	version: '{version}.0.0',
	urls: [
		'https://files.vovsoft.com/copy-files-into-multiple-folders.exe',
		'https://files.vovsoft.com/copy-files-into-multiple-folders-portable.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/copy-files-into-multiple-folders/',
	},
});

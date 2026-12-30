export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vovsoft.com/version-history/folder-splitter/',
		regex: /<span class="notranslate">Folder Splitter (?<version>\d+\.\d+)<\/span>/i,
	},
	version: '{version}.0.0',
	urls: [
		'https://files.vovsoft.com/folder-splitter.exe',
		'https://files.vovsoft.com/folder-splitter-portable.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/folder-splitter/',
	},
});

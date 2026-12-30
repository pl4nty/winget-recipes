export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vovsoft.com/version-history/file-splitter-and-joiner/',
		regex: /<span class="notranslate">File Splitter And Joiner (?<version>\d+\.\d+)<\/span>/i,
	},
	version: '{version}.0.0',
	urls: [
		'https://files.vovsoft.com/file-splitter-and-joiner.exe',
		'https://files.vovsoft.com/file-splitter-and-joiner-portable.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/file-splitter-and-joiner/',
	},
});

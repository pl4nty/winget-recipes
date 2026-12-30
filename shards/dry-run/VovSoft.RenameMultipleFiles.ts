export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vovsoft.com/version-history/rename-multiple-files/',
		regex: /<span class="notranslate">Rename Multiple Files (?<version>\d+\.\d+)<\/span>/i,
	},
	version: '{version}.0.0',
	urls: [
		'https://files.vovsoft.com/rename-multiple-files.exe',
		'https://files.vovsoft.com/rename-multiple-files-portable.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/rename-multiple-files/',
	},
});

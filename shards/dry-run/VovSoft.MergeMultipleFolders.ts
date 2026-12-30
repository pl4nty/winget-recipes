export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vovsoft.com/version-history/merge-multiple-folders/',
		regex: /<span class="notranslate">Merge Multiple Folders (?<version>\d+\.\d+)<\/span>/i,
	},
	version: '{version}.0.0',
	urls: [
		'https://files.vovsoft.com/merge-multiple-folders.exe',
		'https://files.vovsoft.com/merge-multiple-folders-portable.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/merge-multiple-folders/',
	},
});

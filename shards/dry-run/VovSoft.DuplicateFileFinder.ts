export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vovsoft.com/version-history/duplicate-file-finder/',
		regex: /<span class="notranslate">Duplicate File Finder (?<version>\d+\.\d+)<\/span>/i,
	},
	version: '{version}.0.0',
	urls: [
		'https://files.vovsoft.com/duplicate-file-finder.exe',
		'https://files.vovsoft.com/duplicate-file-finder-portable.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/duplicate-file-finder/',
	},
});

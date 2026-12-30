export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vovsoft.com/version-history/open-multiple-files/',
		regex: /<span class="notranslate">Open Multiple Files (?<version>\d+\.\d+)<\/span>/i,
	},
	version: '{version}.0.0',
	urls: [
		'https://files.vovsoft.com/open-multiple-files.exe',
		'https://files.vovsoft.com/open-multiple-files-portable.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/open-multiple-files/',
	},
});

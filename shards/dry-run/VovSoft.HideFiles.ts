export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vovsoft.com/version-history/hide-files/',
		regex: /<span class="notranslate">Hide Files (?<version>\d+\.\d+)<\/span>/i,
	},
	version: '{version}.0.0',
	urls: ['https://files.vovsoft.com/hide-files.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/hide-files/',
	},
});

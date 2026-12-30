export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vovsoft.com/version-history/burn-studio/',
		regex: /<span class="notranslate">Burn Studio (?<version>\d+\.\d+)<\/span>/i,
	},
	version: '{version}.0.0',
	urls: ['https://files.vovsoft.com/burn-studio.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/burn-studio/',
	},
});

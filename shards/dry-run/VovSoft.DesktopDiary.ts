export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vovsoft.com/version-history/desktop-diary/',
		regex: /<span class="notranslate">Desktop Diary (?<version>\d+\.\d+)<\/span>/i,
	},
	version: '{version}.0.0',
	urls: ['https://files.vovsoft.com/desktop-diary.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/desktop-diary/',
	},
});

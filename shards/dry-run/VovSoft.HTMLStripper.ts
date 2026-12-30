export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vovsoft.com/version-history/html-stripper/',
		regex: /<span class="notranslate">HTML Stripper (?<version>\d+\.\d+)<\/span>/i,
	},
	version: '{version}.0.0',
	urls: [
		'https://files.vovsoft.com/html-stripper.exe',
		'https://files.vovsoft.com/html-stripper-portable.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/html-stripper/',
	},
});

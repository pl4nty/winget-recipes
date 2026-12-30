export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vovsoft.com/version-history/domain-checker/',
		regex: /<span class="notranslate">Domain Checker (?<version>\d+\.\d+)<\/span>/i,
	},
	version: '{version}.0.0',
	urls: [
		'https://files.vovsoft.com/domain-checker.exe',
		'https://files.vovsoft.com/domain-checker-portable.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/domain-checker/',
	},
});

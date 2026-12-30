export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vovsoft.com/version-history/prevent-computer-sleep/',
		regex: /<span class="notranslate">Prevent Computer Sleep (?<version>\d+\.\d+)<\/span>/i,
	},
	version: '{version}.0.0',
	urls: [
		'https://files.vovsoft.com/prevent-computer-sleep.exe',
		'https://files.vovsoft.com/prevent-computer-sleep-portable.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/prevent-computer-sleep/',
	},
});

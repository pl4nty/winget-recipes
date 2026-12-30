export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vovsoft.com/version-history/match-pairs/',
		regex: /<span class="notranslate">Match Pairs (?<version>\d+\.\d+)<\/span>/i,
	},
	version: '{version}.0.0',
	urls: [
		'https://files.vovsoft.com/match-pairs.exe',
		'https://files.vovsoft.com/match-pairs-portable.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/match-pairs/',
	},
});

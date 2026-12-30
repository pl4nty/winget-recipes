export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vovsoft.com/version-history/website-spell-checker/',
		regex: /<span class="notranslate">Website Spell Checker (?<version>\d+\.\d+)<\/span>/i,
	},
	version: '{version}.0.0',
	urls: [
		'https://files.vovsoft.com/website-spell-checker.exe',
		'https://files.vovsoft.com/website-spell-checker-portable.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/website-spell-checker/',
	},
});

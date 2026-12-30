export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vovsoft.com/version-history/seo-checker/',
		regex: /<span class="notranslate">SEO Checker (?<version>\d+\.\d+)<\/span>/i,
	},
	version: '{version}.0.0',
	urls: [
		'https://files.vovsoft.com/seo-checker.exe',
		'https://files.vovsoft.com/seo-checker-portable.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/seo-checker/',
	},
});

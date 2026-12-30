export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vovsoft.com/version-history/container-loading-calculator/',
		regex: /<span class="notranslate">Container Loading Calculator (?<version>\d+\.\d+)<\/span>/i,
	},
	version: '{version}.0.0',
	urls: [
		'https://files.vovsoft.com/container-loading-calculator.exe',
		'https://files.vovsoft.com/container-loading-calculator-portable.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/container-loading-calculator/',
	},
});

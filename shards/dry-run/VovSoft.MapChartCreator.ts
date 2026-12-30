export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vovsoft.com/version-history/map-chart-creator/',
		regex: /<span class="notranslate">Map Chart Creator (?<version>\d+\.\d+)<\/span>/i,
	},
	version: '{version}.0.0',
	urls: [
		'https://files.vovsoft.com/map-chart-creator.exe',
		'https://files.vovsoft.com/map-chart-creator-portable.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/map-chart-creator/',
	},
});

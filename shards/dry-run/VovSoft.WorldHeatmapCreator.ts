export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vovsoft.com/version-history/world-heatmap-creator/',
		regex: /<span class="notranslate">World Heatmap Creator (?<version>\d+\.\d+)<\/span>/i,
	},
	version: '{version}.0.0',
	urls: [
		'https://files.vovsoft.com/world-heatmap-creator.exe',
		'https://files.vovsoft.com/world-heatmap-creator-portable.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/world-heatmap-creator/',
	},
});

export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vovsoft.com/version-history/noise-detector/',
		regex: /<span class="notranslate">Noise Detector (?<version>\d+\.\d+)<\/span>/i,
	},
	version: '{version}.0.0',
	urls: [
		'https://files.vovsoft.com/noise-detector.exe',
		'https://files.vovsoft.com/noise-detector-portable.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/noise-detector/',
	},
});

export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vovsoft.com/version-history/webcam-capture/',
		regex: /<span class="notranslate">Webcam Capture (?<version>\d+\.\d+)<\/span>/i,
	},
	version: '{version}.0.0',
	urls: [
		'https://files.vovsoft.com/webcam-capture.exe',
		'https://files.vovsoft.com/webcam-capture-portable.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/webcam-capture/',
	},
});

export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vovsoft.com/version-history/webcam-motion-detector/',
		regex: /<span class="notranslate">Webcam Motion Detector (?<version>\d+\.\d+)<\/span>/i,
	},
	version: '{version}.0.0',
	urls: [
		'https://files.vovsoft.com/webcam-motion-detector.exe',
		'https://files.vovsoft.com/webcam-motion-detector-portable.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/webcam-motion-detector/',
	},
});

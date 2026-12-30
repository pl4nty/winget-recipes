export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vovsoft.com/version-history/watermark-video/',
		regex: /<span class="notranslate">Watermark Video (?<version>\d+\.\d+)<\/span>/i,
	},
	version: '{version}.0.0',
	urls: [
		'https://files.vovsoft.com/watermark-video.exe',
		'https://files.vovsoft.com/watermark-video-portable.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/watermark-video/',
	},
});

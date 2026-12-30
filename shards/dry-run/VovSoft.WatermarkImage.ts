export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vovsoft.com/version-history/watermark-image/',
		regex: /<span class="notranslate">Watermark Image (?<version>\d+\.\d+)<\/span>/i,
	},
	version: '{version}.0.0',
	urls: [
		'https://files.vovsoft.com/watermark-image.exe',
		'https://files.vovsoft.com/watermark-image-portable.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/watermark-image/',
	},
});

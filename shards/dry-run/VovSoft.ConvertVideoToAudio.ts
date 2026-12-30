export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vovsoft.com/version-history/convert-video-to-audio/',
		regex: /<span class="notranslate">Convert Video to Audio (?<version>\d+\.\d+)<\/span>/i,
	},
	version: '{version}.0.0',
	urls: [
		'https://files.vovsoft.com/convert-video-to-audio.exe',
		'https://files.vovsoft.com/convert-video-to-audio-portable.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/convert-video-to-audio/',
	},
});

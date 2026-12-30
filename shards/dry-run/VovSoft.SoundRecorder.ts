export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vovsoft.com/version-history/sound-recorder/',
		regex: /<span class="notranslate">Sound Recorder (?<version>\d+\.\d+)<\/span>/i,
	},
	version: '{version}.0.0',
	urls: [
		'https://files.vovsoft.com/sound-recorder.exe',
		'https://files.vovsoft.com/sound-recorder-portable.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/sound-recorder/',
	},
});

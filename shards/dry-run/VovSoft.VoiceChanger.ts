export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vovsoft.com/version-history/voice-changer/',
		regex: /<span class="notranslate">Voice Changer (?<version>\d+\.\d+)<\/span>/i,
	},
	version: '{version}.0.0',
	urls: [
		'https://files.vovsoft.com/voice-changer.exe',
		'https://files.vovsoft.com/voice-changer-portable.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/voice-changer/',
	},
});

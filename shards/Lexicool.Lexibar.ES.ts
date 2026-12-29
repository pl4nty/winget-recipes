export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['https://downloads.lexicool.com/InstallLexibarES.exe'],
	state: {
		source: 'response-header',
		url: 'https://downloads.lexicool.com/InstallLexibarES.exe',
		header: 'etag',
	},
	releaseNotes: {
		releaseNotesUrl: 'https://www.lexicool.com/lexibar_special_keyboard_characters.asp',
	},
	replace: true,
});

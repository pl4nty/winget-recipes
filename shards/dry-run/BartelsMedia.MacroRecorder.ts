export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://www.macrorecorder.com/MacroRecorderSetup.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.macrorecorder.com/download/changelog/',
	},
});

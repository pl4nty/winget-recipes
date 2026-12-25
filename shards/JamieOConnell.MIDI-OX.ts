export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'http://www.midiox.com/moxchg.htm',
		regex: /Version\s+(\d+(?:\.\d+)+)\s*<\/font>/i,
	},
	urls: ['http://www.midiox.com/zip/midioxse.exe'],
	releaseNotes: {
		releaseNotesUrl: 'http://www.midiox.com/moxchg.htm',
	},
});

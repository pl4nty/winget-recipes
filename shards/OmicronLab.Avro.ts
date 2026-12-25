export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.omicronlab.com/avro-keyboard-download.html',
		regex: /\/download\/setup_avrokeyboard_(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://www.omicronlab.com/download/setup_avrokeyboard_{version}.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.omicronlab.com/avro-keyboard-download.html',
	},
});

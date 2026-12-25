export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'http://www.gcndevelopment.com/gnuradio/downloads.htm',
		regex:
			/downloads\/installers\/v(?<version>\d+(?:\.\d+)+)\/(?<file>gnuradio_\d+(?:\.\d+)+_win64\.msi)/i,
	},
	urls: ['http://www.gcndevelopment.com/gnuradio/downloads/installers/v{version}/{captures.file}'],
	releaseNotes: {
		releaseNotesUrl: 'http://www.gcndevelopment.com/gnuradio/change_log.htm',
	},
});

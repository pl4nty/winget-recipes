export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://bluemaxima.org/auditorium/',
		regex: /Newgrounds%20Auditorium%20Infinity%20(\d+(?:\.\d+)+)\.zip/i,
	},
	urls: ['https://bluemaxima.org/auditorium/Newgrounds%20Auditorium%20Infinity%20{version}.zip'],
	releaseNotes: {
		releaseNotesUrl: 'https://bluemaxima.org/auditorium/',
	},
});

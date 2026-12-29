export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://downloads.isc.org/isc/bind9/9.17.12/',
		regex: /BIND(\d+(?:\.\d+)+)\.x64\.zip/i,
	},
	urls: ['https://downloads.isc.org/isc/bind9/{version}/BIND{version}.x64.zip'],
	releaseNotes: {
		releaseNotesUrl:
			'https://downloads.isc.org/isc/bind9/{version}/doc/arm/html/notes.html#notes-for-bind-9-17-12',
	},
});

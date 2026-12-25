export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		{
			url: 'https://downloads.snapaddy.com/visitreport/windows/snapAddy%20VisitReport%20Setup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	state: {
		source: 'response-header',
		url: 'https://downloads.snapaddy.com/visitreport/windows/snapAddy%20VisitReport%20Setup.exe',
		header: 'etag',
	},
	replace: true,
	releaseNotes: {
		releaseNotesUrl: 'https://snapaddy.com/en/resources/release-notes/',
	},
});

export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://sourceforge.net/projects/gnuwin32/rss?path=/gperf',
		regex:
			/\/gnuwin32\/files\/gperf\/(?<version>\d+(?:\.\d+)+(?:-\d+)?)\/gperf-\k<version>\.exe\/download/i,
	},
	urls: [
		{
			url: 'https://sourceforge.net/projects/gnuwin32/files/gperf/{version}/gperf-{version}.exe/download',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://gnuwin32.sourceforge.net/packages/gperf.htm',
	},
});

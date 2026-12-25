export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://sourceforge.net/projects/gnuwin32/rss?path=/findutils',
		regex:
			/\/gnuwin32\/files\/findutils\/(?<version>\d+(?:\.\d+)+(?:-\d+)?)\/findutils-\k<version>\.exe\/download/i,
	},
	urls: [
		{
			url: 'https://sourceforge.net/projects/gnuwin32/files/findutils/{version}/findutils-{version}.exe/download',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://gnuwin32.sourceforge.net/packages/findutils.htm',
	},
});

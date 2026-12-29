export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://sourceforge.net/projects/gnuwin32/rss?path=/diffutils',
		regex:
			/\/gnuwin32\/files\/diffutils\/(?<version>\d+(?:\.\d+)+(?:-\d+)?)\/diffutils-\k<version>\.exe\/download/i,
	},
	urls: [
		{
			url: 'https://sourceforge.net/projects/gnuwin32/files/diffutils/{version}/diffutils-{version}.exe/download',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://gnuwin32.sourceforge.net/packages/diffutils.htm',
	},
});

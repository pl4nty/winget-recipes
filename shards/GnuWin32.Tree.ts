export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://sourceforge.net/projects/gnuwin32/rss?path=/tree',
		regex:
			/\/gnuwin32\/files\/tree\/(?<version>\d+(?:\.\d+)+(?:-\d+)?)\/tree-\k<version>-setup\.exe\/download/i,
	},
	urls: [
		'https://sourceforge.net/projects/gnuwin32/files/tree/{version}/tree-{version}-setup.exe/download',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://gnuwin32.sourceforge.net/packages/tree.htm',
	},
});

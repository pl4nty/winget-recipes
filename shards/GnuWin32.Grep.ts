export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://sourceforge.net/projects/gnuwin32/rss?path=/grep',
		regex:
			/\/gnuwin32\/files\/grep\/(?<version>\d+(?:\.\d+)+(?:-\d+)?)\/grep-\k<version>-setup\.exe\/download/i,
	},
	urls: [
		'https://sourceforge.net/projects/gnuwin32/files/grep/{version}/grep-{version}-setup.exe/download',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://gnuwin32.sourceforge.net/packages/grep.htm',
	},
});

export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://sourceforge.net/projects/ezwinports/rss',
		regex: /\/files\/make-(\d+(?:\.\d+)+)-without-guile-w32-bin\.zip\/download/i,
	},
	urls: [
		'https://sourceforge.net/projects/ezwinports/files/make-{version}-without-guile-w32-bin.zip/download',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://sourceforge.net/projects/ezwinports/files/',
	},
});

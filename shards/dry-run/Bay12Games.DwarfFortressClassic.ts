export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.bay12games.com/dwarves/',
		regex: /df_(?<version>\d+_\d+)_win\.zip/i,
	},
	version: '{version|_|.}',
	urls: ['https://www.bay12games.com/dwarves/df_{version}_win.zip'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.bay12games.com/dwarves/',
	},
});

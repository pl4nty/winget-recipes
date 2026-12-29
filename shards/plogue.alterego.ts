export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.plogue.com/downloads.html',
		regex: /WIN_AlterEgo_v(\d+\.\d+)\.exe/i,
	},
	version: 'vv{version}',
	urls: ['https://s3.amazonaws.com/palterego/WIN_AlterEgo_v{version}.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.plogue.com/products/alter-ego.html',
	},
});

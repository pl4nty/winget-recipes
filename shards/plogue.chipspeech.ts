export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.plogue.com/downloads.html',
		regex: /WIN_chipspeech_v(\d+\.\d+)\.exe/i,
	},
	version: 'vv{version}',
	urls: ['https://s3.amazonaws.com/chipspeech/WIN_chipspeech_v{version}.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.plogue.com/products/chipspeech.html',
	},
});

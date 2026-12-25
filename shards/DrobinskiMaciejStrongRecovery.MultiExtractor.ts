export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.multiextractor.com/index.html',
		regex: /"softwareVersion":"(\d+(?:\.\d+)+)"/i,
	},
	urls: ['https://www.multiextractor.com/xdownload.php?xfile=MultiExtractor.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.multiextractor.com/index.html#History',
	},
	version: {
		source: 'file',
	},
});

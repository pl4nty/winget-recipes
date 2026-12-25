export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.accum.se/~bosse/',
		regex: /href="filedisk\/filedisk-(\d+)\.zip"/i,
	},
	urls: ['https://www.accum.se/~bosse/filedisk/filedisk-{version}.zip'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.accum.se/~bosse/',
	},
});

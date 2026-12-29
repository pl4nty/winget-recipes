export default defineShard({
	strategy: 'page-match',
	version: '{version}.0',
	pageMatch: {
		url: 'https://www.movavi.com/support/downloads-all.html',
		regex: /-scale=(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://cs18.movavi.com/dl/MovaviPhotoDenoiseSetup.exe'],
	replace: true,
	releaseNotes: {
		releaseNotesUrl: 'https://img.movavi.com/changelog/photodenoise/en_us/changelog',
	},
});

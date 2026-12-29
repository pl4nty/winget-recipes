export default defineShard({
	strategy: 'page-match',
	version: '{version}.0',
	pageMatch: {
		url: 'https://www.movavi.com/support/downloads-all.html',
		regex:
			/\.\d+\.\d+-\.\d+c\.\d+\.\d+\s*\d+\.\d+\.\d+\s*\d+\.\d+\.\d+l\.\d+\s*\d+\.\d+c-(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://cs18.movavi.com/dl/MovaviPhotoFocusSetup.exe'],
	replace: true,
	releaseNotes: {
		releaseNotesUrl: 'https://img.movavi.com/changelog/photofocus/en_us/changelog',
	},
});

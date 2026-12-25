export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.japplis.com/screenshot-crop/version.txt',
		regex: /^(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://www.japplis.com/screenshot-crop/versions/ScreenshotCrop-{version}.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.japplis.com/screenshot-crop/changes.txt',
	},
});

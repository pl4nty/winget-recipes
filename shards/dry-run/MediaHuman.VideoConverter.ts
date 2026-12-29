export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.mediahuman.com/video-converter/changelog.html',
		regex: /<h\d+>Version\s*(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://www.mediahuman.com/files/MHVideoConverter.exe'],
});

export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.mediahuman.com/youtube-to-mp3-converter/changelog.html',
		regex: /<h\d+>Version\s*(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://www.mediahuman.com/files/YouTubeToMP3.exe'],
});

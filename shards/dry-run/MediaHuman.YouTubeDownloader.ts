export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.mediahuman.com/youtube-downloader/changelog.html',
		regex: /<h\d+>Version\s*(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://www.mediahuman.com/files/YouTubeDownloader.exe',
		'https://www.mediahuman.com/files/YouTubeDownloader-x64.exe',
	],
});

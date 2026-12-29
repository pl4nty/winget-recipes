export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://appdownload.deepl.com/windows/0install/release-notes.html',
		regex: /="version-(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://appdownload.deepl.com/windows/0install/DeepLSetup.exe'],
});

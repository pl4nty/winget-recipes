export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://sylpheed.sraoss.jp/en/download.html',
		regex: /\/sylpheed\/win32\/Sylpheed-(\d+(?:\.\d+)+)_setup\.exe"/i,
	},
	urls: ['https://sylpheed.sraoss.jp/sylpheed/win32/Sylpheed-{version}_setup.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://sylpheed.sraoss.jp/en/news.html',
	},
});

export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://greatis.com/a1runguard/news.htm',
		regex: /Version: (\d+(?:\.\d+)+) - /i,
	},
	urls: ['https://www.greatissoftware.com/a1runguard.zip'],
	releaseNotes: {
		releaseNotesUrl: 'https://greatis.com/a1runguard/news.htm',
	},
});

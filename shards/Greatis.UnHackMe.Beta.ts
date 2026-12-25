export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://greatis.com/unhackme/news.htm',
		regex: /Version: (\d+\.\d+\.\d{4}\.\d{4}) - /i,
	},
	urls: ['https://www.greatissoftware.com/unhackme-beta.zip'],
	releaseNotes: {
		releaseNotesUrl: 'https://greatis.com/unhackme/news.htm',
	},
});

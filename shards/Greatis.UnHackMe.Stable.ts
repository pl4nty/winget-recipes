export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.greatis.com/unhackme/download.htm',
		regex: /Latest Release: (\d+\.\d+\.\d{4}\.\d+)/i,
	},
	urls: ['https://www.greatissoftware.com/unhackme.zip'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.greatis.com/unhackme/news.htm',
	},
});

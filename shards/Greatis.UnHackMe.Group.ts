export default {
	'Greatis.UnHackMe.Beta': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://greatis.com/unhackme/news.htm',
			regex: /Version: (\d+\.\d+\.\d{4}\.\d{4}) - /i,
		},
		urls: ['https://www.greatissoftware.com/unhackme-beta.zip'],
		releaseNotes: {
			releaseNotesUrl: 'https://greatis.com/unhackme/news.htm',
		},
	}),
	'Greatis.UnHackMe.Stable': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://www.greatis.com/unhackme/download.htm',
			regex: /Latest Release: (\d+\.\d+\.\d{4}\.\d+)/i,
		},
		urls: ['https://www.greatissoftware.com/unhackme.zip'],
		releaseNotes: {
			releaseNotesUrl: 'https://www.greatis.com/unhackme/news.htm',
		},
	}),
};

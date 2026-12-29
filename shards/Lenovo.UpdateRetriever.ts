export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://download.lenovo.com/pccbbs/thinkvantage_en/updateretriever_5.08.03.92.txt',
		regex: /Version\s*(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://download.lenovo.com/pccbbs/thinkvantage_en/updateretriever_{version}.exe'],
	releaseNotes: {
		releaseNotesUrl:
			'https://download.lenovo.com/pccbbs/thinkvantage_en/updateretriever_{version}.txt',
	},
});

export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://download.lenovo.com/pccbbs/thinkvantage_en/system_update_5.08.04.85.txt',
		regex: /Version\s*(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://download.lenovo.com/pccbbs/thinkvantage_en/system_update_{version}.exe'],
	releaseNotes: {
		releaseNotesUrl:
			'https://download.lenovo.com/pccbbs/thinkvantage_en/system_update_{version}.txt',
	},
});

export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://sandboxlab.ru/download.htm',
		regex: /HippoScan (\d+(?:\.\d+)+)/i,
	},
	urls: ['https://sandboxlab.ru/soft/hipposcan/hipposcan{version|.|}setup.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://sandboxlab.ru/hipposcandoc.htm',
	},
});

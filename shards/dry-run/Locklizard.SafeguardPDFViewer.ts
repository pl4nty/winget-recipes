export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://updates.locklizard.com/Update.inf',
		regex: /Vers=(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://downloads.locklizard.com/SafeguardPDFViewer_v3.exe'],
});

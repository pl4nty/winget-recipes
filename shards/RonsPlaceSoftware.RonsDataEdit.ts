export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.ronsplace.ca/staticlink/product/data-edit/download',
		regex: /Rons Data Edit<br\/><small>(?<version>\d{4}\.\d{2}\.\d{2}\.\d{4})<\/small>/i,
	},
	urls: ['https://www.ronsplace.ca/contentproduct/data-edit/setup.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.ronsplace.ca/staticlink/product/data-edit/history',
	},
});

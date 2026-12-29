export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.zoho.com/salesiq/desktop/windows.html',
		regex: /windows\/SalesIQSetup(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://www.zoho.com/salesiq/desktop/windows/SalesIQSetup{version}.exe'],
});

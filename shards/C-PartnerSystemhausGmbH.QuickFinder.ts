export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://download.c-partner.com/WinGet/QuickFinder.zip'],
		regex: /^(\d+(?:\.\d+)+)\/QuickFinder\.zip$/i,
	},
	urls: ['https://download.c-partner.com/WinGet/{version}/QuickFinder.zip'],
});

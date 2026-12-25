export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'http://www.quickpar.org.uk/',
		regex: /QuickPar version (?<version>\d+(?:\.\d+)+) has now been released/i,
	},
	version: {
		source: 'display',
	},
	urls: ['http://download.quickpar.org.uk/download.php/QuickPar-{version}.0.exe'],
});
